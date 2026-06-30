import { NotificationCard } from "./NotificationCard";
import { notifications } from "@/lib/constants/project-owner-panel/project-details/notification-data";

export function NotificationsSection() {
  return (
    <div className="rounded-2xl bg-white shadow-sm p-4 sm:p-5 flex flex-col gap-4">
      {notifications.map((item) => (
        <NotificationCard
          key={item.title}
          {...item}
        />
      ))}
    </div>
  );
}