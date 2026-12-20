import { useState } from "react";
import { Bell } from "lucide-react";
import { Modal } from "./Modal";

export function NotificationsButton() {
  const [open, setOpen] = useState(false);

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
        <Modal title="Notifications" onClose={() => setOpen(false)}>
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
        </Modal>
      )}
    </>
  );
}