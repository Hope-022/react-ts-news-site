import { NotificationsButton } from "./NotificationsButton";
import { SubscribeButton } from "./SubscribeButton";

export function TopBar() {
  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="hidden items-center justify-between border-b border-bottle/15 px-4 py-1.5 text-xs md:flex">
      <span className="text-bottle/75">{today}</span>
      <div className="flex items-center gap-6">
        <NotificationsButton />
        <SubscribeButton />
      </div>
    </div>
  );
}