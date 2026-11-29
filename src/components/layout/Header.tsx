import { useState } from "react";
import { Bookmark, Menu, Search } from "lucide-react";
import { Link } from "react-router";
import { SITE_NAME } from "../../config/site";
import { SideMenu } from "./SideMenu";
import { Wordmark } from "./Wordmark";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between border-b border-bottle/20 px-4 py-3">
      <Link to="/" aria-label={SITE_NAME} className="text-3xl">
        <Wordmark name={SITE_NAME} />
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/saved" aria-label="Saved stories" className="hover:text-vermilion-deep">
          <Bookmark size={20} />
        </Link>
        <Link to="/search" aria-label="Search" className="hover:text-vermilion-deep">
          <Search size={20} />
        </Link>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className="hover:text-vermilion-deep"
        >
          <Menu size={20} />
        </button>
      </div>
      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}