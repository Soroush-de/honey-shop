import Link from "next/link";
import Logo from "./Logo";
import CartLink from "./shop/CartLink";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "/products", label: "محصولات" },
  { href: "/journey", label: "روند تهیه" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-brown/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="صفحه اصلی"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="text-brown-soft transition-colors hover:text-brown">{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <CartLink />
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
