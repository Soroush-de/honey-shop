import Link from "next/link";
import Logo from "./Logo";
import DripEdge from "./DripEdge";
import CartLink from "./shop/CartLink";

const links = [
  { href: "/#why", label: "چرا ما" },
  { href: "/products", label: "محصولات" },
  { href: "/#story", label: "داستان ما" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <DripEdge fill="honey" animated />
      <div className="absolute inset-x-0 top-0 mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-[68px]">
        <Link href="/" aria-label="الهه"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-brown md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CartLink />
          <Link href="/products" className="rounded-full bg-brown px-5 py-2 text-sm font-medium text-cream shadow-[0_6px_16px_-6px_rgba(58,36,20,.6)] transition-transform hover:-translate-y-0.5">
            خرید عسل
          </Link>
        </div>
      </div>
    </header>
  );
}
