import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";

export function Sidebar() {
  return <aside className="sidebar"><div className="sidebar-caption">WORKSPACE</div><nav aria-label="Main navigation"><Link className="side-link side-link--active" href="/"><Icon name="grid" size={18} /> Overview</Link><Link className="side-link" href="/#products"><Icon name="box" size={18} /> Products</Link><Link className="side-link" href="/login"><Icon name="settings" size={18} /> Account</Link></nav><div className="sidebar-note"><strong>Build with clarity.</strong><span>Atoms to pages, all in one starter.</span></div></aside>;
}
