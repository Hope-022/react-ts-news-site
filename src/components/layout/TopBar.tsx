import { Bell } from "lucide-react";

export function TopBar() {
  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="hidden md:flex items-center justify-between px-4 py-1.5 text-xs border-b border-gray-100">
      <span className="text-bottle/75">{today}</span>
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-1 text-bottle font-medium">
          <Bell size={14} />
          Manage Notifications
        </button>
        <button className="text-bottle font-semibold">Subscribe</button>
      </div>
    </div>
  );
}
