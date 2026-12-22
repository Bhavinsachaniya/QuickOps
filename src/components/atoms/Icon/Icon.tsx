import type { IconProps } from "@phosphor-icons/react";
import { Cube, GearSix, MagnifyingGlass, Sparkle, SquaresFour } from "@phosphor-icons/react/dist/ssr";

export type IconName = "search" | "grid" | "box" | "settings" | "spark";
export type AppIconProps = Omit<IconProps, "ref"> & { name: IconName; size?: number };

const icons = {
  search: MagnifyingGlass,
  grid: SquaresFour,
  box: Cube,
  settings: GearSix,
  spark: Sparkle,
};

export function Icon({ name, size = 20, ...props }: AppIconProps) {
  const IconComponent = icons[name];
  return <IconComponent size={size} aria-hidden="true" {...props} />;
}

