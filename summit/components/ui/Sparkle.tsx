// The NORSTEC star (same shape as /images/star.svg on norstec.no), coloured via currentColor.
export default function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M64 0L75.3137 52.6863L128 64L75.3137 75.3137L64 128L52.6863 75.3137L0 64L52.6863 52.6863L64 0Z" />
    </svg>
  );
}
