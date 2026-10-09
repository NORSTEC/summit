// Shared layout classes so every section lines up with the hero and contact section.
export const CONTAINER = "mx-auto w-full max-w-[1160px] px-[clamp(20px,4vw,40px)]";
// One spacing rhythm for the whole site:
//   SECTION  — space above every section (= the gap between two sections)
//   PAGE_END — space after the last section on a page
//   inside a section: heading → text mt-6, text → content mt-10
export const SECTION = "pt-[clamp(104px,14vh,136px)] md:pt-[clamp(144px,22vh,240px)]";
export const PAGE_END = "pb-[clamp(104px,14vh,136px)] md:pb-[clamp(144px,22vh,240px)]";
export const H2 = "text-[clamp(1.75rem,4vw,3.5rem)] font-light leading-[1.08]";
export const BODY = "text-lg leading-relaxed text-paper/80";
