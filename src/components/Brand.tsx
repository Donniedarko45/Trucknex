export interface BrandProps {
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 20, className = "" }: BrandMarkProps) {
  return (
    <img
      src="/images/trucknex-mark.webp"
      alt=""
      width={96}
      height={55}
      decoding="async"
      aria-hidden="true"
      className={`brand-mark-img ${className}`.trim()}
      style={{ height: size, width: "auto" }}
    />
  );
}

export function Brand({ size = "md", onClick }: BrandProps) {
  return (
    <a
      href="#top"
      className={`brand brand--${size}`}
      aria-label="TruckNex home"
      onClick={onClick}
    >
      <img
        src="/images/trucknex-logo-dark.webp"
        alt="TruckNex"
        width={270}
        height={72}
        decoding="async"
        className="brand-logo"
      />
    </a>
  );
}
