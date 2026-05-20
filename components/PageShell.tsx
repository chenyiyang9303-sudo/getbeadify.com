import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="no-print">{children}</main>
      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
