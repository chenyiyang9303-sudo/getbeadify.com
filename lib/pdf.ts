import { jsPDF } from "jspdf";
import type { Pattern } from "./pattern-engine/types";
import { drawPattern } from "./render";

interface PdfOpts {
  title: string;
  brand: string;
  estMinutes: number;
  /** Pro removes the footer watermark. Free exports keep it (personal use). */
  pro?: boolean;
}

/**
 * Visible-but-usable watermark on the current page:
 *  - a low-opacity diagonal "getbeadify.com" across the page (clearly a free,
 *    watermarked export — codes stay readable so it is still buildable), and
 *  - a solid footer line in the bottom margin.
 * Pro removes both.
 */
function stamp(
  doc: jsPDF,
  pw: number,
  ph: number,
  pro: boolean | undefined,
): void {
  if (pro) return;

  // diagonal brand watermark (low opacity so the chart stays followable)
  try {
    type GStateCtor = new (o: { opacity: number }) => unknown;
    const G = (doc as unknown as { GState: GStateCtor }).GState;
    const setG = (doc as unknown as { setGState: (g: unknown) => void })
      .setGState;
    if (G && setG) {
      setG.call(doc, new G({ opacity: 0.1 }));
      doc.setFont("helvetica", "bold");
      doc.setTextColor(255, 107, 91);
      doc.setFontSize(64);
      doc.text("getbeadify.com", pw / 2, ph / 2 - 10, {
        align: "center",
        angle: 28,
      });
      doc.setFontSize(20);
      doc.text("FREE PATTERN · UPGRADE TO REMOVE", pw / 2, ph / 2 + 40, {
        align: "center",
        angle: 28,
      });
      setG.call(doc, new G({ opacity: 1 }));
    }
  } catch {
    /* opacity GState unsupported — footer below still applies */
  }

  // solid footer line in the bottom margin
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(150, 120, 112);
  doc.text(
    "Made free with Beadify · getbeadify.com — free for personal & classroom use · commercial use requires Pro",
    pw / 2,
    ph - 14,
    { align: "center" },
  );
}

function readableInk(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? [43, 33, 24] : [255, 255, 255];
}

function rgbOf(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

/**
 * Build the printable deliverable: a cover page (meta + shopping list +
 * preview) followed by full-width chart pages paginated by rows, with row
 * and column rulers and a color code in every cell — mirroring the
 * professional bead-pattern PDF crafters expect.
 */
export function exportPatternPdf(pattern: Pattern, opts: PdfOpts): void {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: "a4",
  });
  const PW = doc.internal.pageSize.getWidth(); // 842
  const PH = doc.internal.pageSize.getHeight(); // 595
  const M = 32;

  /* ---------------- cover ---------------- */
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(43, 33, 24);
  doc.text(`${opts.brand} Bead Pattern`, M, M + 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(90, 78, 66);
  const meta = [
    `Brand: ${opts.brand}`,
    `Grid size: ${pattern.width} x ${pattern.height}`,
    `Total: ${pattern.totalBeads.toLocaleString()} beads`,
    `Colors: ${pattern.colors.length}`,
    `Estimated time: ~${opts.estMinutes} min`,
  ];
  meta.forEach((t, i) => doc.text(t, M, M + 38 + i * 16));
  doc.setTextColor(140, 130, 120);
  doc.setFontSize(9);
  doc.text(
    "When the chart is dense, zoom in on this PDF to read the color codes clearly.",
    M,
    M + 38 + meta.length * 16 + 8,
  );

  // preview image (right side)
  try {
    const cv = document.createElement("canvas");
    drawPattern(cv, pattern, {
      cell: 8,
      showCodes: false,
      showGrid: false,
      bead: false,
    });
    const maxW = 320;
    const maxH = PH - 2 * M;
    const ratio = Math.min(maxW / cv.width, maxH / cv.height);
    const iw = cv.width * ratio;
    const ih = cv.height * ratio;
    doc.addImage(
      cv.toDataURL("image/png"),
      "PNG",
      PW - M - iw,
      M,
      iw,
      ih,
    );
  } catch {
    /* preview is optional */
  }

  // shopping list (sorted desc — pattern.colors is already sorted)
  let cy = M + 38 + meta.length * 16 + 34;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(43, 33, 24);
  doc.text("Color shopping list", M, cy);
  cy += 16;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  const colW = 250;
  const lineH = pattern.colors.length > 28 ? 12 : 15;
  const bottom = PH - M;
  let col = 0;
  let y = cy;
  for (const c of pattern.colors) {
    if (y + lineH > bottom) {
      col += 1;
      y = cy;
      if (M + (col + 1) * colW > PW - M - 330) break; // keep clear of preview
    }
    const x = M + col * colW;
    const [r, g, b] = rgbOf(c.hex);
    doc.setFillColor(r, g, b);
    doc.setDrawColor(210, 205, 198);
    doc.rect(x, y - 8, 11, 11, "FD");
    doc.setTextColor(43, 33, 24);
    doc.text(
      `${c.code}  ${c.name}  x ${c.count}`,
      x + 17,
      y,
    );
    y += lineH;
  }

  stamp(doc, PW, PH, opts.pro);

  /* ---------------- chart pages ---------------- */
  const leftRuler = 26;
  const topRuler = 16;
  const usableW = PW - 2 * M - leftRuler;
  const usableH = PH - 2 * M - topRuler - 14;
  const cell = Math.min(16, usableW / pattern.width);
  const rowsPerPage = Math.max(1, Math.floor(usableH / cell));
  const codeFont = Math.max(3, Math.min(7, cell * 0.42));
  const showCode = cell >= 5;

  for (let r0 = 0; r0 < pattern.height; r0 += rowsPerPage) {
    doc.addPage();
    const r1 = Math.min(pattern.height, r0 + rowsPerPage);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(43, 33, 24);
    doc.text(
      `${opts.brand} pattern · rows ${r0 + 1}-${r1} · cols 1-${pattern.width}`,
      M,
      M,
    );

    const ox = M + leftRuler;
    const oy = M + 8 + topRuler;

    // column ruler
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(120, 110, 100);
    for (let x = 0; x < pattern.width; x++) {
      if ((x + 1) % 5 === 0 || x === 0) {
        doc.text(String(x + 1), ox + x * cell + cell / 2, oy - 4, {
          align: "center",
        });
      }
    }

    for (let y = r0; y < r1; y++) {
      const py = oy + (y - r0) * cell;
      if ((y + 1) % 5 === 0 || y === r0) {
        doc.text(String(y + 1), ox - 6, py + cell / 2 + 2, {
          align: "right",
        });
      }
      for (let x = 0; x < pattern.width; x++) {
        const ci = pattern.cells[y * pattern.width + x].colorIndex;
        const px = ox + x * cell;
        if (ci < 0) continue;
        const c = pattern.colors[ci];
        const [r, g, b] = rgbOf(c.hex);
        doc.setFillColor(r, g, b);
        doc.rect(px, py, cell, cell, "F");
        if (showCode) {
          const [tr, tg, tb] = readableInk(c.hex);
          doc.setTextColor(tr, tg, tb);
          doc.setFontSize(codeFont);
          doc.text(
            c.code.replace(/^[A-Za-z]+/, ""),
            px + cell / 2,
            py + cell / 2 + codeFont * 0.35,
            { align: "center" },
          );
        }
      }
    }

    // gridlines: light each cell, bold every 10
    const gridW = pattern.width * cell;
    const gridH = (r1 - r0) * cell;
    doc.setLineWidth(0.2);
    doc.setDrawColor(180, 172, 162);
    for (let x = 0; x <= pattern.width; x++) {
      doc.line(ox + x * cell, oy, ox + x * cell, oy + gridH);
    }
    for (let y = 0; y <= r1 - r0; y++) {
      doc.line(ox, oy + y * cell, ox + gridW, oy + y * cell);
    }
    doc.setLineWidth(0.7);
    doc.setDrawColor(90, 80, 70);
    for (let x = 0; x <= pattern.width; x += 10) {
      doc.line(ox + x * cell, oy, ox + x * cell, oy + gridH);
    }
    for (let y = r0 - (r0 % 10); y <= r1; y += 10) {
      if (y < r0) continue;
      doc.line(ox, oy + (y - r0) * cell, ox + gridW, oy + (y - r0) * cell);
    }

    stamp(doc, PW, PH, opts.pro);
  }

  doc.save(`${opts.title || "pattern"}-${opts.brand}-pattern.pdf`);
}
