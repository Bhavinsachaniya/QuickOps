import Link from "next/link";
import { AvatarGroup } from "@/components/molecules/AvatarGroup";
import { BrandLogo } from "@/components/atoms/BrandLogo";

export function Navbar() {
  return <header className="navbar"><Link className="brand" href="/" aria-label="QuickOps Home"><BrandLogo /></Link><div className="navbar-right"><span className="team-label">Your team</span><AvatarGroup names={["Alex Kim", "Sam Lee", "Jordan Ray"]} /><Link className="account-link" href="/login">Account →</Link></div></header>;
}
