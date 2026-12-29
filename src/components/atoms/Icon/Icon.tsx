import type { IconProps } from "@phosphor-icons/react";
import {
  BehanceLogo,
  Check,
  Code,
  Cube,
  GearSix,
  Handshake,
  Infinity as InfinityIcon,
  InstagramLogo,
  Layout,
  Lightning,
  LinkedinLogo,
  MagnifyingGlass,
  Sparkle,
  SquaresFour,
  Stack,
  Target,
  TrendUp,
  WhatsappLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";

export type IconName =
  | "search"
  | "grid"
  | "box"
  | "settings"
  | "spark"
  | "layout"
  | "code"
  | "trendUp"
  | "stack"
  | "target"
  | "lightning"
  | "handshake"
  | "infinity"
  | "check"
  | "linkedin"
  | "whatsapp"
  | "instagram"
  | "x"
  | "behance";

export type AppIconProps = Omit<IconProps, "ref"> & { name: IconName; size?: number };

const icons = {
  search: MagnifyingGlass,
  grid: SquaresFour,
  box: Cube,
  settings: GearSix,
  spark: Sparkle,
  layout: Layout,
  code: Code,
  trendUp: TrendUp,
  stack: Stack,
  target: Target,
  lightning: Lightning,
  handshake: Handshake,
  infinity: InfinityIcon,
  check: Check,
  linkedin: LinkedinLogo,
  whatsapp: WhatsappLogo,
  instagram: InstagramLogo,
  x: XLogo,
  behance: BehanceLogo,
};

export function Icon({ name, size = 20, ...props }: AppIconProps) {
  const IconComponent = icons[name];
  return <IconComponent size={size} aria-hidden="true" {...props} />;
}

