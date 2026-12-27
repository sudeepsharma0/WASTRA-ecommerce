import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArchiveIcon,
  BagIcon,
  CashIcon,
  UsersIcon,
} from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";

const TYPE_ICONS = {
  order: BagIcon,
  stock: ArchiveIcon,
  customer: UsersIcon,
  payment: CashIcon,
};

export default function Notifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } =
    useAdminData();
  const [tab, setTab] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible =
    tab === "Unread" ? notifications.filter((n) => !n.read) : notifications;

  const tabClass = (name) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
      tab === name
        ? "border-brand bg-brand text-white"
        : "border-[#b2b2b2] bg-white text-black hover:bg-[#f3eeea]"
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Notifications</h1>
          <p className="mt-1 text-sm text-[#454545]">
            Stay updated with your store activities
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">
            Demo only: these are sample notifications and reset when you refresh.
          </p>
        </div>
        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className="rounded-lg border border-brand px-5 py-2.5 text-sm font-medium text-brand hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-brand"
        >
          Mark all as read
        </button>
      </div>

      <div role="group" aria-label="Filter notifications" className="mt-6 flex gap-2">
        <button type="button" aria-pressed={tab === "All"} onClick={() => setTab("All")} className={tabClass("All")}>
          All ({notifications.length})
        </button>
        <button type="button" aria-pressed={tab === "Unread"} onClick={() => setTab("Unread")} className={tabClass("Unread")}>
          Unread ({unreadCount})
        </button>
      </div>

      <ul className="mt-4 divide-y divide-[#eeeeee] overflow-hidden rounded-[10px] border border-[#b2b2b2] bg-white">
        {visible.map((item) => {
          const IconComponent = TYPE_ICONS[item.type];
          return (
            <li
              key={item.id}
              className={`flex items-start gap-4 p-4 ${item.read ? "" : "bg-[#fbf7f2]"}`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-[#a0633c] text-white">
                <IconComponent size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  {item.title}
                  {!item.read && (
                    <>
                      <span aria-hidden="true" className="size-2 rounded-full bg-[#a50808]" />
                      <span className="sr-only">Unread</span>
                    </>
                  )}
                </p>
                <p className="text-sm text-[#454545]">{item.message}</p>
                <p className="mt-1 text-xs text-[#6b7280]">{item.time}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <Link
                  to={item.to}
                  onClick={() => markNotificationRead(item.id)}
                  className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                >
                  View
                </Link>
                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(item.id)}
                    className="rounded-lg border border-[#454545] px-3 py-1.5 text-xs font-medium hover:bg-[#f3eeea]"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && (
        <p className="mt-6 text-center text-sm text-[#454545]">
          You are all caught up. There are no unread notifications.
        </p>
      )}
    </div>
  );
}
