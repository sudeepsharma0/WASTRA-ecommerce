import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Bell,
  UserRound,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import vastraLogo from "../../assets/vastra-logo.svg";

const SHOP_CATEGORIES = [
  { name: "New Arrivals", path: "/products?category=new-arrivals" },
  { name: "Men's Wear", path: "/products?category=men" },
  { name: "Women's Wear", path: "/products?category=women" },
  { name: "Kids Wear", path: "/products?category=kids" },
  { name: "Caps & Accessories", path: "/products?category=accessories" },
  { name: "Bags", path: "/products?category=bags" },
];

const CULTURAL_COLLECTIONS = [
  { name: "Nepali Heritage", path: "/products?collection=nepali-heritage" },
  { name: "Newari Edit", path: "/products?collection=newari" },
  { name: "Rai Edit", path: "/products?collection=rai" },
  { name: "Himalayan Edit", path: "/products?collection=himalayan" },
];

function SearchForm({ onSearch, mobile = false }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`flex items-center border border-sand bg-cream transition-all duration-200 focus-within:border-terracotta focus-within:ring-2 focus-within:ring-terracotta/10 ${
        mobile ? "w-full rounded-full px-4" : "w-52 rounded-full px-3 xl:w-56"
      }`}
    >
      <Search size={18} strokeWidth={1.6} className="shrink-0 text-brand" />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-text outline-none placeholder:text-text/50"
      />
    </form>
  );
}

function IconButton({ to, label, children, onClick }) {
  const className =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-brand-dark transition-colors duration-200 hover:bg-sand hover:text-burgundy";

  if (to) {
    return (
      <Link to={to} aria-label={label} title={label} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  );
}

export default function Header() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false);

  const closeTimer = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();

    closeTimer.current = setTimeout(() => {
      setCollectionOpen(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setCollectionOpen(false);
        setMenuOpen(false);
        setMobileCollectionOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  const handleSearch = (query) => {
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* VASTRA Logo */}
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src={vastraLogo}
            alt="VASTRA"
            className="h-10 w-auto max-w-48 object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden h-full items-center gap-7 lg:flex xl:gap-9">
          <Link
            to="/"
            className="text-sm font-medium text-text transition-colors hover:text-terracotta"
          >
            Home
          </Link>

          {/* Collection Dropdown */}
          <div
            className="flex h-full items-center"
            onMouseEnter={() => {
              clearCloseTimer();
              setCollectionOpen(true);
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              onClick={() => {
                clearCloseTimer();
                setCollectionOpen(true);
              }}
              aria-expanded={collectionOpen}
              className={`flex h-full items-center gap-1.5 text-sm font-medium transition-colors ${
                collectionOpen
                  ? "text-terracotta"
                  : "text-text hover:text-terracotta"
              }`}
            >
              Collection
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${
                  collectionOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {collectionOpen && (
              <div
                className="absolute left-0 right-0 top-full w-full border-t border-sand bg-white shadow-lg"
                onMouseEnter={clearCloseTimer}
                onMouseLeave={scheduleClose}
              >
                <div className="mx-auto grid max-w-6xl grid-cols-3 gap-12 px-8 py-9">
                  {/* Shop by Category */}
                  <div>
                    <p className="mb-7 text-xs font-semibold uppercase tracking-widest text-terracotta">
                      Shop by Category
                    </p>

                    <div className="flex flex-col gap-4 mt-3">
                      {SHOP_CATEGORIES.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setCollectionOpen(false)}
                          className="group flex items-center justify-between text-sm text-text transition-colors hover:text-terracotta"
                        >
                          <span>{item.name}</span>

                          <ArrowUpRight
                            size={15}
                            className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Cultural Collections */}
                  <div>
                    <p className="mb-7 text-xs font-semibold uppercase tracking-widest text-terracotta">
                      Cultural Collections
                    </p>

                    <div className="flex flex-col gap-4 mt-3">
                      {CULTURAL_COLLECTIONS.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setCollectionOpen(false)}
                          className="group flex items-center justify-between text-sm text-text transition-colors hover:text-terracotta"
                        >
                          <span>{item.name}</span>

                          <ArrowUpRight
                            size={15}
                            className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Discover VASTRA */}
                  <div className="flex flex-col justify-center border-l border-sand pl-9">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-terracotta">
                      Discover VASTRA
                    </p>

                    <h3 className="mb-3 font-heading text-2xl text-brand-dark">
                      Tradition meets modern style.
                    </h3>

                    <p className="mb-5 text-sm leading-6 text-text/70">
                      Explore clothing that brings cultural identity and
                      contemporary fashion together.
                    </p>

                    <Link
                      to="/products"
                      onClick={() => setCollectionOpen(false)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy transition-colors hover:text-terracotta"
                    >
                      Explore all collections
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className="text-sm font-medium text-text transition-colors hover:text-terracotta"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="text-sm font-medium text-text transition-colors hover:text-terracotta"
          >
            Contact Us
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 xl:flex 2xl:gap-4">
          <SearchForm onSearch={handleSearch} />

          <div className="flex items-center gap-1 2xl:gap-2">
            <IconButton to="/wishlist" label="Wishlist">
              <Heart size={21} strokeWidth={1.6} />
            </IconButton>

            <IconButton to="/cart" label="Cart">
              <ShoppingBag size={21} strokeWidth={1.6} />
            </IconButton>

            <IconButton label="Notifications">
              <Bell size={21} strokeWidth={1.6} />
            </IconButton>

            <IconButton to="/account/profile" label="My Account">
              <UserRound size={21} strokeWidth={1.6} />
            </IconButton>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <IconButton to="/wishlist" label="Wishlist">
            <Heart size={21} strokeWidth={1.6} />
          </IconButton>

          <IconButton to="/cart" label="Cart">
            <ShoppingBag size={21} strokeWidth={1.6} />
          </IconButton>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-dark transition-colors hover:bg-sand"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-sand bg-white px-5 py-5 shadow-lg xl:hidden">
          <div className="mb-5">
            <SearchForm onSearch={handleSearch} mobile />
          </div>

          <nav className="flex flex-col">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="border-b border-sand/60 py-3.5 text-sm font-medium text-text"
            >
              Home
            </Link>

            <button
              type="button"
              onClick={() => setMobileCollectionOpen(!mobileCollectionOpen)}
              className="flex items-center justify-between border-b border-sand/60 py-3.5 text-left text-sm font-medium text-text"
            >
              Collection
              <ChevronDown
                size={17}
                className={`transition-transform ${
                  mobileCollectionOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileCollectionOpen && (
              <div className="space-y-4 bg-cream px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  Shop by Category
                </p>

                {SHOP_CATEGORIES.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="block text-sm text-brand"
                  >
                    {item.name}
                  </Link>
                ))}

                <p className="pt-2 text-xs font-semibold uppercase tracking-widest text-terracotta">
                  Cultural Collections
                </p>

                {CULTURAL_COLLECTIONS.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="block text-sm text-brand"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="border-b border-sand/60 py-3.5 text-sm font-medium text-text"
            >
              About
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="border-b border-sand/60 py-3.5 text-sm font-medium text-text"
            >
              Contact Us
            </Link>

            <Link
              to="/account/profile"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3.5 text-sm font-medium text-text"
            >
              <UserRound size={18} />
              My Account
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3.5 text-left text-sm font-medium text-text"
            >
              <Bell size={18} />
              Notifications
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
