type P = { className?: string };
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden {...line}><path d="M4 10h12M11 5l5 5-5 5" /></svg>
);
export const PhoneIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}><path d="M6.6 3.5h2.6l1.5 4-2 1.6a12 12 0 0 0 6.2 6.2l1.6-2 4 1.5v2.6a2.1 2.1 0 0 1-2.3 2.1A17 17 0 0 1 4.5 5.8a2.1 2.1 0 0 1 2.1-2.3Z" /></svg>
);
export const PinIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...line}><path d="M12 21s7-6.2 7-11.3A7 7 0 0 0 5 9.700C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.700" r="2.500" /></svg>
);
export const CheckIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden {...line}><path d="m4 10.500 4 4 8-9" /></svg>
);
export const StarIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden fill="currentColor"><path d="m10 1.800 2.500 5.200 5.700.8-4.100 4 1 5.700L10 14.800l-5.100 2.700 1-5.700-4.100-4 5.700-.8L10 1.800Z" /></svg>
);
export const WhatsAppIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
);

const TOOTH =
  "M50 15C40 7 25 3 15 12 4 23 8 40 14 53c5 11 5 25 9 39 3 11 12 11 15 0 3-12 4-24 12-24s9 12 12 24c3 11 12 11 15 0 4-14 4-28 9-39 6-13 10-30-1-41C75 3 60 7 50 15Z";

/** HappyDent mark: a tooth that carries the brand's smile curve. */
export const LogoMark = ({ className = "h-9" }: P) => (
  <svg viewBox="0 0 100 106" className={className} aria-hidden>
    <path d={TOOTH} fill="currentColor" />
    <path d="M30 36c8 15 32 15 40 0" fill="none" stroke="var(--color-teal)" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/** Translucent sculptural tooth used as a floating decoration. */
export function GlassTooth({ className = "", id }: { className?: string; id: string }) {
  return (
    <svg viewBox="0 0 100 106" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset=".45" stopColor="#bfe9e6" stopOpacity=".32" />
          <stop offset="1" stopColor="#d9c6a5" stopOpacity=".55" />
        </linearGradient>
        <radialGradient id={`${id}-h`} cx=".28" cy=".2" r=".4">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={TOOTH} fill={`url(#${id}-f)`} stroke="#fff" strokeOpacity=".55" strokeWidth=".8" />
      <path d={TOOTH} fill={`url(#${id}-h)`} />
    </svg>
  );
}

export const Stars = ({ className = "" }: P) => (
  <span className={`inline-flex gap-1 text-champagne ${className}`} role="img" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} className="size-[1.1em]" />)}
  </span>
);
