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
  const defaultSize = width || height || 44;
  const resolvedWidth = width || defaultSize;
  const resolvedHeight = height || defaultSize;
  const isOnDark = variant === "white";

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${
        isOnDark ? "rounded-full bg-white/95 p-1 shadow-2xs" : ""
      } ${className}`}
    >
      <Image
        src="/brand/logo-original.webp"
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        priority={priority}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
