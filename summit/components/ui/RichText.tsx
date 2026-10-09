import { Fragment } from "react";

// [label](https://…) links and plain email addresses.
const TOKEN = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const LINK = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/;
const LINK_CLASS = "contact-link text-paper underline underline-offset-4";

/** Strips [label](url) down to the label — for places that need plain text (e.g. JSON-LD). */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** Renders plain text with [label](url) links and email addresses turned into links. */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
        const link = part.match(LINK);
        if (link) {
          return (
            <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              {link[1]}
            </a>
          );
        }
        return (
          <a key={index} href={`mailto:${part}`} className={LINK_CLASS}>
            {part}
          </a>
        );
      })}
    </>
  );
}
