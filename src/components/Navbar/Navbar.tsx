import type { NavbarProps } from "../../types/creator";

export default function Navbar ({children}: NavbarProps) {
  return <nav className="nav-bar">{children}</nav>;
}