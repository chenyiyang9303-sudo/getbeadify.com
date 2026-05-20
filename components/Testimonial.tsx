/**
 * Reusable testimonial card for REAL, consented customer quotes only.
 *
 * Do NOT populate this with invented quotes or stock/AI faces presented as
 * customers — that is deceptive marketing (and FTC-actionable in the US).
 * Once you have real users who agreed to be quoted:
 *   - `name`/`role` = the real person (with permission)
 *   - `avatarUrl` = a photo they provided, or omit it to show initials
 * Then render <Testimonial> in place of <SocialProof> on the homepage.
 */
export interface TestimonialData {
  quote: string;
  name: string;
  role?: string;
  avatarUrl?: string;
}

export function Testimonial({ quote, name, role, avatarUrl }: TestimonialData) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return (
    <figure className="card">
      <blockquote className="font-display text-lg leading-snug">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={name}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-coral font-bold text-white">
            {initial}
          </span>
        )}
        <span className="text-sm">
          <span className="font-semibold">{name}</span>
          {role ? (
            <span className="block text-ink/50">{role}</span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}
