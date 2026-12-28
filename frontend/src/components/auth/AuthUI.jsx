import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Search, Menu, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import logo from "../../assets/logo.jpeg";

const NAV_LINKS = ["Home", "Categories", "About", "Contact"];

function SearchBar({ className = "" }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border border-[#8a8079] bg-white px-4 py-2 ${className}`}
    >
      <Search className="h-4 w-4 shrink-0 text-black" />
      <input
        type="search"
        aria-label="Search"
        placeholder="Search for clothes, brands, etc...."
        className="w-full bg-transparent text-sm text-black outline-none placeholder:text-[#4a4a4a]"
      />
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b-2 border-[#cfc8c1] bg-[#f9efe6] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-8">
       <Link to="/" className="shrink-0">
  <img src={logo} alt="Vatra" className="h-18 w-auto sm:h-13" />
</Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="text-sm text-black hover:text-[#8b5a2b]">
              {link}
            </a>
          ))}
        </nav>

        <SearchBar className="hidden w-full max-w-xs md:flex" />

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-lg bg-[#8b5a2b] px-6 py-2 text-sm font-medium text-white hover:bg-[#744a22]"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="text-black lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchBar />
      </div>

      {open && (
        <nav className="flex flex-col border-t border-[#cfc8c1] px-4 py-2 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="py-2 text-sm text-black">
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function InputField({ label, name, type = "text", icon: Icon, error, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-black">
        {label}
      </label>
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 focus-within:ring-2 focus-within:ring-[#7b4f2e]/40 ${
          error ? "border-red-600" : "border-[#6f655d]"
        }`}
      >
        <Icon className="h-5 w-5 shrink-0 text-black" />
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className="w-full min-w-0 bg-transparent text-base text-black outline-none placeholder:text-[#6b6560] sm:text-sm"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? `Hide ${label}` : `Show ${label}`}
            className="text-black"
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
    </div>
  );
}

export function SocialLogin() {
  return (
    <>
          <div className="my-6 flex items-center gap-4 text-sm text-[#4a4a4a]">
            <span className="h-px flex-1 bg-[#6f655d]" />
            or continue with
            <span className="h-px flex-1 bg-[#6f655d]" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-3 whitespace-nowrap rounded-xl border border-[#6f655d] px-3 py-3 text-sm font-semibold text-black hover:bg-[#dccdbd]"
            >
              <FcGoogle className="h-5 w-5" />
              Continue with Google
            </button>
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-3 whitespace-nowrap rounded-xl border border-[#6f655d] px-3 py-3 text-sm font-semibold text-black hover:bg-[#dccdbd]"
            >
              <FaFacebook className="h-5 w-5 text-[#1877f2]" />
              Continue with Facebook
            </button>
          </div>
    </>
  );
}