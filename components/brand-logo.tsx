import Image from "next/image";

export function BrandMark({ size = 42 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="brand-mark"
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.32) }}
    >
      <Image
        src="/images/trust-wallet-icon.webp"
        alt=""
        width={size}
        height={size}
        className="brand-mark-image"
      />
    </span>
  );
}
