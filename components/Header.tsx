import Link from "next/link";
import Logo from "./Logo";
import DripEdge from "./DripEdge";
import CartLink from "./shop/CartLink";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "/#why", label: "فرق کجاست" },
  { href: "/products", label: "محصولات" },
  { href: "/journey", label: "روند تهیه" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];

export default function Header() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
      <DripEdge fill="honey" animated />
      <div className="pointer-events-auto absolute inset-x-0 top-0 mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-[72px]">
        <Link href="/" aria-label="الهه"><Logo /></Link>
        <nav className="hidden items-center gap-10 text-sm text-brown/70 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-brown">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CartLink />
          <MobileMenu links={[...links, { href: "/cart", label: "سبد خرید" }]} />
          <Link href="/products" className="hidden rounded-full bg-honey px-5 py-2 text-sm font-medium text-brown shadow-[0_6px_16px_-6px_rgba(201,127,10,.6)] transition-all hover:-translate-y-0.5 md:block">
            خرید عسل
          </Link>
        </div>
      </div>
    </header>
  );
}
