import Image from "next/image";

export interface BrandLogoProps {
  variant?: "primary" | "white" | "monochrome" | "symbol";
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  alt?: string;
}

export function BrandLogo({
  variant = "primary",
  className = "",
  width,
  height,
  priority = false,
  alt = "Janta Hospital Lohardaga - Official Logo",
}: BrandLogoProps) {
  const isSymbol = variant === "symbol";

  // Default dimensions preserving aspect ratios (4.6:1 for lockup, 1:1 for symbol)
  const defaultWidth = isSymbol ? (width || 44) : (width || 184);
  const defaultHeight = isSymbol ? (height || 44) : (height || 40);

  const srcMap = {
    primary: "/brand/logo-primary.svg",
    white: "/brand/logo-white.svg",
    monochrome: "/brand/logo-monochrome.svg",
    symbol: "/brand/logo-symbol.svg",
  };

  const src = srcMap[variant] || srcMap.primary;

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={defaultWidth}
        height={defaultHeight}
        priority={priority}
        className="h-auto max-h-full w-auto object-contain"
      />
    </div>
  );
}
