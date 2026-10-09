// Separator dot for "11 March 2027 · Trondheim Spektrum" and the footer: a small round dot
// in the timer colon's faint colour. Drawn with CSS so it sits centred on every device.
export default function Dot({ className = "mx-2.5" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[0.3em] w-[0.3em] -translate-y-[0.12em] rounded-full bg-faint align-middle ${className}`}
    />
  );
}
