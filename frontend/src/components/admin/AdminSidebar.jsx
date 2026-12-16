import { Link, NavLink } from "react-router-dom";
import {
  ArchiveIcon,
  BarChartIcon,
  BellIcon,
  GridIcon,
  HomeIcon,
  LogoutIcon,
  SlidersIcon,
  TagIcon,
  TruckIcon,
  UserCircleIcon,
  UserIcon,
  UsersIcon,
} from "./icons";

const NAV_ITEMS = [
  { label: "Dashboard", to: "/admin/dashboard", Icon: HomeIcon },
  { label: "Categories", to: "/admin/categories", Icon: GridIcon },
  { label: "Inventory", to: "/admin/inventory", Icon: ArchiveIcon },
  { label: "Orders", to: "/admin/orders", Icon: TruckIcon },
  { label: "Products", to: "/admin/products", Icon: TagIcon },
  { label: "Customer", to: "/admin/customers", Icon: UserIcon },
  { label: "Sellers", to: "/admin/sellers", Icon: UsersIcon },
  { label: "Profile", to: "/admin/profile", Icon: UserCircleIcon },
  { label: "Notifications", to: "/admin/notifications", Icon: BellIcon },
  { label: "Reports", to: "/admin/reports", Icon: BarChartIcon },
  { label: "Settings", to: "/admin/settings", Icon: SlidersIcon },
];

const itemClass = ({ isActive }) =>
  `flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-base font-medium text-black transition-colors hover:bg-[#e9dfd5] ${
    isActive ? "bg-[#e9dfd5]" : ""
  }`;

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 top-14 z-30 bg-black/30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed bottom-0 left-0 top-14 z-40 flex w-64 flex-col overflow-y-auto bg-[#f3eeea] px-3 py-5 transition-transform lg:sticky lg:h-[calc(100vh-3.5rem)] lg:w-[207px] lg:translate-x-0 lg:shrink-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav aria-label="Admin" className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map(({ label, to, Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={itemClass}>
              <Icon />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Demo only: there is no real login yet, so this goes to the login page. */}
        <Link
          to="/admin/login"
          className="mt-6 flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-base font-medium hover:bg-[#e9dfd5]"
        >
          <LogoutIcon />
          Log out
        </Link>
      </aside>
    </>
  );
}
