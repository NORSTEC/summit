// The separator dot used in "11 March 2027 · Trondheim Spektrum" and the footer —
// the timer's colon style (Space Mono, faint), a bit larger than the text around it.
export default function Dot({ className = "mx-2.5" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-block align-middle font-mono text-[1.6em] leading-[0] text-faint ${className}`}>
      ·
    </span>
  );
}
