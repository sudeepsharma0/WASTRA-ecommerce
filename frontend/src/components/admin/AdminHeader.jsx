import { Link } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";
import {
  BellIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  SlidersIcon,
} from "./icons";

export default function AdminHeader({ menuOpen, onMenuClick }) {
  const { adminProfile, notifications, adminSettings } = useAdminData();
  const unread = notifications.filter((n) => !n.read).length;
  const firstName = adminProfile.name.split(" ")[0];

  return (
    <header className="sticky top-0 z-50 h-14 bg-[#f8efe6] shadow-[0_4px_2px_rgba(0,0,0,0.25)]">
      <div className="flex h-full items-center justify-between gap-4 px-4 lg:px-[60px]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="text-black lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="admin-sidebar"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          {/* Replace with the WASTRA logo image when it is ready. */}
          <Link
            to="/admin/dashboard"
            className="max-w-[200px] truncate font-heading text-2xl font-semibold tracking-wide text-brand"
          >
            {adminSettings.storeName}
          </Link>
        </div>

        <div className="flex items-center gap-5 lg:gap-7">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="hidden h-[37px] w-[260px] items-center gap-1 rounded-[13px] border border-[#868686] bg-white px-2.5 md:flex"
          >
            <SearchIcon />
            <input
              type="search"
              placeholder="Search ..."
              aria-label="Search"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-black"
            />
          </form>

          <Link
            to="/admin/notifications"
            aria-label={
              unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
            }
            className="relative hover:text-brand"
          >
            <BellIcon />
            {unread > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-2 flex size-[18px] items-center justify-center rounded-full bg-[#a50808] text-[11px] font-medium text-white"
              >
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </Link>
          <Link
            to="/admin/settings"
            aria-label="Settings"
            className="hover:text-brand"
          >
            <SlidersIcon />
          </Link>
          <Link
            to="/admin/profile"
            className="flex items-center gap-1.5"
            aria-label="Admin profile"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-[#4b2e2b] text-sm font-medium text-white">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-xs font-medium sm:inline">{firstName}</span>
            <ChevronDownIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}
