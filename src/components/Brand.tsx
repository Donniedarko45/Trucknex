export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <path d="M12 18h26v8H28.5V47h-8V26H12v-8Z" fill="#F59E0B" />
        <path
          d="M36 47V25.5h6.8L51.5 37.5v-12H58V47h-6.5L42.5 34.4V47H36Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" className="brand" aria-label="TRUCKNEX home" onClick={onClick}>
      <BrandMark />
      <span className="brand-wordmark">
        TRUCK<span>NEX</span>
      </span>
    </a>
  );
}
