/* eslint-disable @next/next/no-img-element -- images come from an external CDN with their own sizing */
import { imageUrl, type TeamMember } from "@/content/summit";
import FlipPhoto from "@/components/team/FlipPhoto";
import { GLOW_TILE, GLOW_TILE_LIGHTS } from "@/components/team/glow";

// Round liquid-glass icon buttons, like the other buttons on the site.
const ICON_LINK =
  "liquid-glass flex h-9 w-9 items-center justify-center rounded-full text-paper/80 transition-[color,transform] duration-300 hover:-translate-y-px hover:text-emerald focus-visible:outline-offset-[3px] focus-visible:[outline:2px_solid_var(--color-acid)]";

/**
 * Team card: square photo, name, role and round glass mail/LinkedIn buttons.
 * Spacing and any dividers come from the parent (carousel / credits modal).
 * `decorative` is for the duplicated copies in the looping carousel (hidden from
 * screen readers and the tab order).
 */
export default function TeamCard({
  member,
  decorative = false,
  flippable = false,
}: {
  member: TeamMember;
  decorative?: boolean;
  /** In the carousel: the photo flips over to reveal Timmus (launch-party easter egg). */
  flippable?: boolean;
}) {
  const tabIndex = decorative ? -1 : undefined;
  const crop = member.imageRect ? `rect=${member.imageRect}&` : "";
  const photo = member.image ? (
        <img
          src={imageUrl(member.image, `${crop}w=600&h=600&fit=crop`)}
          alt={decorative ? "" : `Photo of ${member.name}`}
          width={600}
          height={600}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="aspect-square w-full bg-[rgba(244,238,221,0.05)] object-cover"
        />
      ) : (
        <InitialsTile name={member.name} />
      );
  return (
    <article className="h-full">
      {flippable ? (
        <FlipPhoto name={member.name} decorative={decorative}>
          {photo}
        </FlipPhoto>
      ) : (
        photo
      )}
      <div className="pt-4">
        <h3 className="text-lg font-light leading-snug">{member.name}</h3>
        <p className="mt-0.5 text-sm font-extralight text-paper/70">{member.role}</p>
        <div className="mt-4 flex gap-2">
          <a href={`mailto:${member.email}`} className={ICON_LINK} tabIndex={tabIndex} aria-label={`Email ${member.name}`} title={member.email}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
              <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
              <path d="m4 7.5 8 5.5 8-5.5" />
            </svg>
          </a>
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={ICON_LINK}
              tabIndex={tabIndex}
              aria-label={`${member.name} on LinkedIn`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[15px] w-[15px]">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// Stand-in for people who don't want a photo: their initials, large and thin, on the
// same soft emerald / acid / pink glow as the hero.
function InitialsTile({ name }: { name: string }) {
  const parts = name.split(" ").filter(Boolean);
  const initials = `${parts[0]?.[0] ?? ""}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`.toUpperCase();
  return (
    <div aria-hidden="true" className={GLOW_TILE}>
      <div className={GLOW_TILE_LIGHTS} />
      <span className="relative text-[clamp(3.5rem,9vw,5.5rem)] font-extralight uppercase tracking-[0.02em] text-paper">
        {initials}
      </span>
    </div>
  );
}
