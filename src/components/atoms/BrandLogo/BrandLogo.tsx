import Image from "next/image";

export type BrandLogoProps = {
  width?: number;
};

export function BrandLogo({ width = 144 }: BrandLogoProps) {
  return <Image src="/brand/quickops-logo.png" alt="QuickOps" width={width} height={width / 3} priority />;
}

