import { CATEGORIES, RADIO_LINK, type Category } from "../../config/categories";
import { Link } from "react-router";
import { pathForCategory } from "../../utils/paths";


interface CategoryNavProps {
  activeSlug?: string;
}

export function CategoryNav({ activeSlug }: CategoryNavProps) {
  const allItems: Category[] = [
    { slug: "home", label: "Home" },
    ...CATEGORIES,
    RADIO_LINK,
  ];

  return (
    <nav className="relative bg-bottle">
      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto whitespace-nowrap px-4 pt-2.5 md:flex-wrap md:gap-6 md:overflow-visible">
        {allItems.map((item) => (
          <Link
            key={item.slug}
            to={pathForCategory(item.slug)}
            aria-current={item.slug === activeSlug ? "page" : undefined}
            className={`snap-start border-b-[3px] pb-2 text-xs font-semibold uppercase tracking-wide${
              item.slug === activeSlug
                   ? "border-vermilion text-bone"
                : "border-transparent text-bone/75 hover:text-bone"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-linear-to-l from-bottle to-transparent md:hidden" />
    </nav>
  );
}
