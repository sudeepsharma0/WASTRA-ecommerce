import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "My Profile", path: "/account/profile", icon: "👤" },
  { name: "My Addresses", path: "/account/addresses", icon: "📍" },
  { name: "Account Settings", path: "/account/settings", icon: "⚙️" },
];

export default function AccountSidebar() {
  return (
    <aside className="w-full rounded-xl border border-stone-200 bg-white p-5 md:w-64">
      <div className="mb-6 border-b border-stone-100 pb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
          My Account
        </p>
        <h2 className="mt-2 font-heading text-xl font-semibold text-stone-800">
          Welcome Back!
        </h2>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand text-white"
                  : "text-stone-600 hover:bg-stone-100"
              }`
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
