import Image from "next/image";

/**
 * 中文站「煜知智能」，英文站「yuzhi」。
 * compact：中文去掉 YUZHI 小字，用于 Header 等小尺寸；white：深色背景反白。
 */
export default function BrandLogo({
  locale,
  white = false,
  compact = false,
  className = "h-10 w-auto",
  priority = false,
}: {
  locale: string;
  white?: boolean;
  compact?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const en = locale === "en";
  const variant = en ? "en" : compact ? "zh-compact" : "zh";
  const width = en ? 175 : compact ? 198 : 194;
  return (
    <Image
      src={`/brand/yuzhi-logo-${variant}${white && !compact ? "-white" : ""}.svg`}
      alt={en ? "yuzhi" : "煜知智能"}
      width={width}
      height={64}
      priority={priority}
      className={className}
    />
  );
}
