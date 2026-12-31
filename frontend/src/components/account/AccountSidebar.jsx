import { NavLink } from "react-router-dom";
import { UserRound, MapPin, Settings } from "lucide-react";

const menuItems = [
  {
    name: "My Profile",
    path: "/account/profile",
    icon: UserRound,
  },
  {
    name: "My Addresses",
    path: "/account/addresses",
    icon: MapPin,
  },
  {
    name: "Account Settings",
    path: "/account/settings",
    icon: Settings,
  },
];

export default function AccountSidebar() {
  return (
    <aside className="w-full shrink-0 md:w-60">
      <nav
        aria-label="Account navigation"
        className="flex gap-1 overflow-x-auto border-b border-sand pb-2 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-5"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 border-b-2 px-4 py-3 text-sm transition-colors md:border-b-0 md:border-l-2 ${
                  isActive
                    ? "border-brand bg-cream font-medium text-brand-dark md:bg-cream"
                    : "border-transparent text-text hover:bg-cream hover:text-brand-dark"
                }`
              }
            >
              <Icon size={18} strokeWidth={1.7} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
