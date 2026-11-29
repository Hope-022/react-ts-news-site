import { useState } from "react";
import { Bell, X } from "lucide-react";
import { useEscapeKey } from "../../hooks/useEscapeKey";

export function NotificationsButton() {
  const [open, setOpen] = useState(false);
  useEscapeKey(() => setOpen(false), open);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-1 font-medium hover:underline"
      >
        <Bell size={14} />
        Manage Notifications
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notifications-title"
            className="relative w-full max-w-sm rounded-lg bg-bone p-6 text-bottle shadow-xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close notifications"
              className="absolute right-3 top-3"
            >
              <X size={20} />
            </button>
            <h2 id="notifications-title" className="font-display text-xl uppercase">
              Notifications
            </h2>
            <p className="mt-3 text-sm">
              Breaking-news alerts are coming soon. When they launch, you'll be able to
              choose which categories you want to hear about here.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-full bg-bottle px-5 py-2 text-sm font-bold text-bone"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}