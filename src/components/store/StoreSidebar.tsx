import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag, FiUser, FiSearch } from "react-icons/fi";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

const navMain = [
  { href: "/", label: "Home" },
  { href: "/store", label: "Catalog" },
];

const navSecondary = [
  { href: "/store#contact", label: "Contact" },
  { href: "/store#faq", label: "FAQ" },
  { href: "/store#shipping", label: "Shipping" },
];

export default function StoreSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[200px] flex-col bg-[#00aee6] px-5 py-5 text-white sm:w-[220px] lg:w-[240px]">
      <div className="mb-8 flex justify-end">
        <button
          type="button"
          aria-label="Cart, 0 items"
          className="relative transition-opacity hover:opacity-80"
        >
          <FiShoppingBag className="h-5 w-5" strokeWidth={1.5} />
          <span className="absolute -right-2 -top-1.5 text-[10px] font-medium leading-none">
            0
          </span>
        </button>
      </div>

      <Link href="/store" className="mb-10 block transition-opacity hover:opacity-90">
        <Image
          src="/logos/white.svg"
          alt="Karibu"
          width={160}
          height={60}
          unoptimized
          className="h-11 w-auto brightness-0 invert sm:h-12"
        />
        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em]">
          Swag Shop
        </p>
      </Link>

      <nav aria-label="Store" className="mb-8">
        <ul>
          {navMain.map((link, i) => (
            <li key={link.label}>
              {i > 0 ? (
                <div className="border-t border-white/40" aria-hidden />
              ) : null}
              <Link
                href={link.href}
                className="block py-3 text-sm font-extrabold uppercase tracking-wide transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
              {i === navMain.length - 1 ? (
                <div className="border-t border-white/40" aria-hidden />
              ) : null}
            </li>
          ))}
        </ul>
      </nav>

      <div className="mb-8 flex items-center gap-4 text-[#fbdf39]">
        <Link href="#" aria-label="Account" className="transition-opacity hover:opacity-80">
          <FiUser className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </Link>
        <Link href="#" aria-label="Search" className="transition-opacity hover:opacity-80">
          <FiSearch className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </Link>
        <Link href="#" aria-label="Instagram" className="transition-opacity hover:opacity-80">
          <FaInstagram className="h-[18px] w-[18px]" />
        </Link>
        <Link href="#" aria-label="Facebook" className="transition-opacity hover:opacity-80">
          <FaFacebookF className="h-4 w-4" />
        </Link>
      </div>

      <nav aria-label="Store help">
        <ul className="space-y-2.5">
          {navSecondary.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-xs font-medium uppercase tracking-wide transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <p className="mt-auto pt-10 text-[10px] uppercase tracking-wide text-white/90">
        © 2026 Karibu AFCON
      </p>
    </aside>
  );
}
