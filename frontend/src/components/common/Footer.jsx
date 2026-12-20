import { Link } from "react-router-dom";

// Pages for these items are not in the route list yet, so they are plain text.
// Turn them into <Link> items when the team adds those pages.
const ABOUT_ITEMS = [
  "About",
  "Contact Us",
  "Shipping Policy",
  "Exchange and Refund",
  "Terms and Conditions",
  "Privacy Policy",
];

const STORES = [
  { name: "KATHMANDU STORE", address: "Kirtipur" },
  { name: "POKHARA STORE", address: "New Rd, Pokhara" },
  { name: "CHITWAN STORE", address: "Bharatpur, Chitwan" },
];

// Same query-string names as the Header. Confirm them with the team.
const SHOP_LINKS = [
  { label: "New Arrivals", to: "/products?sort=newest" },
  { label: "Men Collections", to: "/products?category=men" },
  { label: "Women Collections", to: "/products?category=women" },
  { label: "Kids Collections", to: "/products?category=kids" },
  { label: "Caps", to: "/products?category=caps" },
  { label: "Bags", to: "/products?category=bags" },
];

// TODO: Replace with the real WASTRA contact details.
// The phone number comes from the Figma design; the others are placeholders.
const CONTACT = {
  phone: "+977 9703746892",
  email: "wastra@example.com",
  socials: ["Instagram - WASTRA", "Facebook - WASTRA", "Tiktok - WASTRA"],
};

const headingClass = "mb-3 text-lg font-medium";

export default function Footer() {
  return (
    <footer className="border-t border-[#cfcfcf] bg-cream font-alt text-black">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-[120px] lg:py-16">
        <section>
          <h2 className={headingClass}>ABOUT WASTRA</h2>
          <ul className="space-y-1 text-sm">
            {ABOUT_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>OUR STORES</h2>
          <ul className="space-y-4 text-sm">
            {STORES.map((store) => (
              <li key={store.name}>
                <p className="font-medium">{store.name}</p>
                <p>{store.address}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>SHOP NOW</h2>
          <ul className="space-y-1 text-sm">
            {SHOP_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={headingClass}>CONTACT</h2>
          <div className="space-y-4 text-sm">
            <div>
              <p>Call us</p>
              <p>{CONTACT.phone}</p>
            </div>
            <div>
              <p>E-mail</p>
              <p>{CONTACT.email}</p>
              {CONTACT.socials.map((social) => (
                <p key={social}>{social}</p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
}