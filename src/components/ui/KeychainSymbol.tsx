type SymbolKind = 'tag' | 'rings' | 'clip' | 'location';

export default function KeychainSymbol({
  kind,
  className = '',
}: {
  kind: SymbolKind;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {kind === 'tag' && (
        <>
          <path d="M24 23h22l8 8v24H24z" />
          <circle cx="36" cy="34" r="3" />
          <path d="M36 23v-5a9 9 0 1 0-9 9" />
          <path d="M31 44h15m-15 6h9" />
        </>
      )}

      {kind === 'rings' && (
        <>
          <ellipse
            cx="24"
            cy="29"
            rx="14"
            ry="19"
            transform="rotate(-24 24 29)"
          />
          <ellipse
            cx="41"
            cy="36"
            rx="14"
            ry="19"
            transform="rotate(24 41 36)"
          />
          <path d="m25 18 3 3m13 24 3 3" />
        </>
      )}

      {kind === 'clip' && (
        <>
          <path d="m28 50 18-27a9 9 0 0 0-15-10L15 37a14 14 0 0 0 23 16l15-22" />
          <path d="m25 37 14-20m-3 25-8 12" />
          <path d="m18 19 6 4" />
        </>
      )}

      {kind === 'location' && (
        <>
          <path d="M48 25c0 13-16 29-16 29S16 38 16 25a16 16 0 1 1 32 0Z" />
          <circle cx="32" cy="25" r="6" />
          <path d="M17 56H9m46 0h-8" />
        </>
      )}
    </svg>
  );
}