import { SITE_NAME, SITE_TAGLINE } from "../../config/site";
import { CATEGORIES, RADIO_LINK } from "../../config/categories";
import { Link } from "react-router";
import { pathForCategory } from "../../utils/paths";

export function Footer() {
  const year = new Date().getFullYear();

  return (
        <footer className="mt-10 bg-bottle px-6 py-10 text-bone">
      <p className="font-display text-3xl uppercase tracking-tight">{SITE_NAME}</p>
      <p className="mt-1 text-sm text-bone/80">{SITE_TAGLINE}</p>

      <nav className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-sm ">
        {[...CATEGORIES, RADIO_LINK].map((item) => (
          <Link key={item.slug} to={pathForCategory(item.slug)} className="hover:underline">
            {item.label}
          </Link>
        ))}
      </nav>

      <p className="mt-8 border-t border-bone/20 pt-4 text-xs text-bone/75">
        © 2020 - {year} {SITE_NAME} Media Limited. All rights reserved.
      </p>
            <p className="mt-2 text-xs text-bone/75">
        Naija Wire is a portfolio project. Articles on this site are sample content.
      </p>
    </footer>
  );
}