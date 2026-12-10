"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const utilityLinks = [
  { href: "#", label: "AFCON 2027™" },
  { href: "#", label: "Meeting Incentives" },
  { href: "/store", label: "Store" },
  { href: "#", label: "Blog" },
  { href: "#", label: "Travel Trade" },
  { href: "#", label: "Press" },
  { href: "#", label: "Advertise" },
  { href: "#", label: "Accessibility" },
];

const navLinks = [
  { href: "/things-to-do", label: "Things to Do" },
  { href: "/events", label: "Events" },
  { href: "/food-drink", label: "Food & Drink" },
  { href: "/explore", label: "Explore" },
  { href: "/nightlife", label: "Nightlife" },
  { href: "#", label: "Sports" },
  { href: "/plan", label: "Plan" },
  { href: "/meet", label: "Meet" },
  { href: "/hotel-offers", label: "Hotel Offers" },
  { href: "#destinations", label: "Destinations" },
];

function isActive(href: string, pathname: string) {
  if (href.startsWith("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-magenta">
        <nav
          aria-label="Utility"
          className="mx-auto flex max-w-[1400px] items-center justify-center gap-x-5 overflow-x-auto px-4 py-2 sm:gap-x-6 lg:gap-x-8"
        >
          {utilityLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="shrink-0 text-[10px] font-medium uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-80 sm:text-[11px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main navigation bar */}
      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
          <Link
            href="/"
            className="relative shrink-0 transition-opacity hover:opacity-90"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logos/coloured.svg"
              alt="Karibu"
              width={152}
              height={56}
              priority
              unoptimized
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-start gap-x-3 overflow-x-auto xl:flex xl:gap-x-4 2xl:gap-x-5"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`shrink-0 text-[11px] font-bold uppercase tracking-[0.04em] transition-opacity hover:opacity-70 2xl:text-xs ${
                  isActive(link.href, pathname)
                    ? "text-[#00aee6]"
                    : "text-magenta"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Search"
              className="text-teal transition-opacity hover:opacity-70"
            >
              <SearchIcon />
            </button>

            <span className="hidden h-6 w-px bg-black/15 sm:block" aria-hidden />

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex flex-col justify-center gap-[5px] text-magenta"
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className={`block h-[2px] w-6 bg-current transition-transform ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-transform ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Expandable menu (used on smaller screens + as overflow for all nav items) */}
        {open && (
          <nav
            aria-label="Menu"
            className="max-h-[70vh] overflow-y-auto border-t border-black/5 bg-white px-4 py-5 sm:px-6 lg:px-8"
          >
            <ul className="mx-auto grid max-w-[1400px] gap-1 sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`block px-2 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-magenta/5 ${
                      isActive(link.href, pathname)
                        ? "text-[#00aee6]"
                        : "text-magenta"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mx-auto mt-4 grid max-w-[1400px] gap-1 border-t border-black/5 pt-4 sm:grid-cols-2 lg:grid-cols-4 xl:mt-0 xl:border-t-0 xl:pt-0">
              {utilityLinks.map((link) => (
                <li key={`menu-${link.label}`}>
                  <Link
                    href={link.href}
                    className="block px-2 py-2 text-xs font-medium uppercase tracking-wide text-muted transition-colors hover:text-magenta"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}
