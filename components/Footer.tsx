import Link from "next/link";
import Logo from "./Logo";

const links = [
  { href: "/products", label: "محصولات" },
  { href: "/journey", label: "روند تهیه" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
  { href: "/cart", label: "سبد خرید" },
];

export default function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <Logo light />
        <nav aria-label="پیوندها" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cream/70">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="transition-colors hover:text-cream">{label}</Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-cream/10 px-6 py-5 text-center text-xs text-cream/50">
        پروژه‌ی تمرینی؛ سفارش‌ها واقعی نیستند.
      </p>
    </footer>
  );
}
