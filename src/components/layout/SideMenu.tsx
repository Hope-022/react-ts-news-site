import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { X } from "lucide-react";
import { CATEGORIES, RADIO_LINK, type Category } from "../../config/categories";
import { SITE_NAME } from "../../config/site";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { pathForCategory } from "../../utils/paths";
import { NotificationsButton } from "./NotificationsButton";
import { SubscribeButton } from "./SubscribeButton";

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

const linkClass =
  "flex items-center border-b border-bone/15 py-3 text-sm font-semibold uppercase tracking-wide hover:text-white";

export function SideMenu({ open, onClose }: SideMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEscapeKey(onClose, open);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const items: Category[] = [{ slug: "home", label: "Home" }, ...CATEGORIES, RADIO_LINK];

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${SITE_NAME} menu`}
        className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col bg-bottle text-bone shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-bone/20 px-4 py-4">
          <span className="font-display text-xl uppercase tracking-tight">{SITE_NAME}</span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>
        <nav aria-label="Full menu" className="flex-1 overflow-y-auto px-4 py-2">
          <ul>
            {items.map((item) => (
              <li key={item.slug}>
                <Link to={pathForCategory(item.slug)} onClick={onClose} className={linkClass}>
                  {item.label}
                  {item.seasonal && (
                    <span className="ml-2 rounded bg-vermilion-deep px-1.5 py-0.5 text-[10px] font-bold normal-case text-white">
                      Seasonal
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 border-t border-bone/20 pt-2">
            <li>
              <Link to="/saved" onClick={onClose} className={linkClass}>
                Saved stories
              </Link>
            </li>
            <li>
              <Link to="/search" onClick={onClose} className={linkClass}>
                Search
              </Link>
            </li>
                        <li className="border-b border-bone/15 py-3 text-sm font-semibold uppercase tracking-wide">
              <SubscribeButton />
            </li>
            <li className="border-b border-bone/15 py-3 text-sm font-semibold uppercase tracking-wide">
              <NotificationsButton />
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
}