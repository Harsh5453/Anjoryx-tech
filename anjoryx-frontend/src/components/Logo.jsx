/** ANJORYX mark: a drafted "A" with a teal crossbar that runs past the frame. */
export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="12" fill="#2563EB" />
      <path d="M15 50 32 14l17 36" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="miter" />
      <path d="M22 39h33" stroke="#2DD4BF" strokeWidth="6" />
    </svg>
  );
}

export default function Logo({ onDark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-[1.3rem] font-bold tracking-[-0.01em] ${onDark ? 'text-white' : 'text-ink'}`}>
        ANJORYX
      </span>
    </span>
  );
}
