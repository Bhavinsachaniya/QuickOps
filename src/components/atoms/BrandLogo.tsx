import Image from "next/image";

export function BrandLogo({ width = 144 }: { width?: number }) {
  return <Image src="/brand/quickops-logo.png" alt="QuickOps" width={width} height={width / 3} priority />;
}
