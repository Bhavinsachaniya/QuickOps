import type { IconProps } from "@phosphor-icons/react";
import { Cube, GearSix, MagnifyingGlass, Sparkle, SquaresFour } from "@phosphor-icons/react/dist/ssr";

type Name = "search" | "grid" | "box" | "settings" | "spark";
type Props = Omit<IconProps, "ref"> & { name: Name; size?: number };

const icons = {
  search: MagnifyingGlass,
  grid: SquaresFour,
  box: Cube,
  settings: GearSix,
  spark: Sparkle,
};

export function Icon({ name, size = 20, ...props }: Props) {
  const IconComponent = icons[name];
  return <IconComponent size={size} aria-hidden="true" {...props} />;
}
