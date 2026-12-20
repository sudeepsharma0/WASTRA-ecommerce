import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// NOTE: Category links use query strings (?category=men). The product listing
// page owner (Sudip) must read these. Confirm the names with the team.
const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "New Arrivals", to: "/products?sort=newest" },
  { label: "Men’s Wear", to: "/products?category=men" },
  { label: "Women’s Wear", to: "/products?category=women" },
  { label: "Kids Wear", to: "/products?category=kids" },
  { label: "Caps", to: "/products?category=caps" },
  { label: "Bags", to: "/products?category=bags" },
];

function Icon({ size = 24, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const SearchIcon = () => (
  <Icon size={20}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </Icon>
);

const HeartIcon = () => (
  <Icon>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </Icon>
);

const CartIcon = () => (
  <Icon>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </Icon>
);

const BellIcon = () => (
  <Icon>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </Icon>
);

const UserIcon = () => (
  <Icon>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

const MenuIcon = () => (
  <Icon>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Icon>
);

const CloseIcon = () => (
  <Icon>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
);

function SearchForm({ query, setQuery, onSubmit, className = "" }) {
  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={`h-9 items-center gap-1 rounded-[13px] border border-[#868686] bg-white px-2.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand ${className}`}
    >
      <SearchIcon />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search ..."
        aria-label="Search products"
        className="min-w-0 flex-1 bg-transparent font-alt text-sm text-black outline-none placeholder:text-black"
      />
    </form>
  );
}

const iconLink = "text-black transition-colors hover:text-brand";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/products?search=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-sand shadow-[0_4px_2px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 lg:px-[78px]">
        {/* Replace this wordmark with the WASTRA logo image when it is ready. */}
        <Link
          to="/"
          className="font-heading text-2xl font-semibold tracking-wide text-brand"
        >
          WASTRA
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-6 text-sm font-medium lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="whitespace-nowrap text-black transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 lg:gap-6">
          <SearchForm
            query={query}
            setQuery={setQuery}
            onSubmit={handleSearch}
            className="hidden w-44 lg:flex"
          />

          <Link to="/wishlist" aria-label="Wishlist" className={iconLink}>
            <HeartIcon />
          </Link>
          <Link to="/cart" aria-label="Cart" className={iconLink}>
            <CartIcon />
          </Link>
          {/* Notifications have no page yet, so this is a button for now. */}
          <button
            type="button"
            aria-label="Notifications"
            className={`${iconLink} hidden sm:inline-flex`}
          >
            <BellIcon />
          </button>
          <Link to="/account/profile" aria-label="My account" className={iconLink}>
            <UserIcon />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`${iconLink} lg:hidden`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-[#e3d5c6] bg-sand px-4 pb-4 pt-3 lg:hidden"
        >
          <SearchForm
            query={query}
            setQuery={setQuery}
            onSubmit={handleSearch}
            className="flex w-full"
          />
          <nav aria-label="Mobile" className="mt-3 flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-[#e3d5c6] py-3 text-sm font-medium text-black hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}