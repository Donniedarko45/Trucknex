export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" focusable="false">
        <path
          d="M10 17h20v6.5h-6.5V47H16.5V23.5H10V17Z"
          fill="#F59E0B"
        />
        <path
          d="M33 47V17h6.6L47.5 34.8V17H54v30h-6.4L39.5 29.2V47H33Z"
          fill="#F6F5F1"
        />
      </svg>
    </span>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      className="brand"
      aria-label="TRUCKNEX home"
      onClick={onClick}
    >
      <BrandMark />
      <span className="brand-wordmark">
        TRUCK<span>NEX</span>
      </span>
    </a>
  );
}
