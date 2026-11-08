import Link from "next/link";
import Logo from "./Logo";
import DripEdge from "./DripEdge";
import CartLink from "./shop/CartLink";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "/#why", label: "چرا ما" },
  { href: "/products", label: "محصولات" },
  { href: "/journey", label: "روند تهیه عسل" },
];

export default function Header() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
      <DripEdge fill="honey" animated />
      <div className="pointer-events-auto absolute inset-x-0 top-0 mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-[68px]">
        <Link href="/" aria-label="الهه"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-brown md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-opacity hover:opacity-60">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CartLink />
          <MobileMenu links={[...links, { href: "/cart", label: "سبد خرید" }]} />
          <Link href="/products" className="hidden rounded-full md:block bg-brown px-5 py-2.5 text-sm font-medium text-cream shadow-[0_6px_16px_-6px_rgba(58,36,20,.6)] transition-transform hover:-translate-y-0.5">
            خرید عسل
          </Link>
        </div>
      </div>
    </header>
  );
}
