export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden>
        <path d="M20 2 L37 12 V28 L20 38 L3 28 V12 Z" fill="none" stroke="#C6A15B" strokeWidth="1.5" />
        <path d="M20 9 L30 15 V25 L20 31 L10 25 V15 Z" fill="#C6A15B" opacity="0.18" />
        <path d="M14 27 V13 M14 20 L24 13 M17.5 17.5 L25 27" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[22px] font-semibold tracking-wide">Keystone Crest</span>
        <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.42em] opacity-70">Realty</span>
      </span>
    </span>
  );
}
