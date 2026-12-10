import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaThreads, FaXTwitter } from "react-icons/fa6";

const exploreLinks = [
  { href: "/things-to-do", label: "Things to Do" },
  { href: "/events", label: "Events" },
  { href: "/food-drink", label: "Food & Drink" },
  { href: "/explore", label: "Explore" },
  { href: "/nightlife", label: "Nightlife" },
  { href: "#", label: "Sports" },
  { href: "/plan", label: "Plan" },
  { href: "/meet", label: "Meet" },
  { href: "/hotel-offers", label: "Hotel Offers" },
];

const companyLinks = [
  "About Us",
  "Careers",
  "Official Visitors Guide",
  "Accessibility",
  "Sustainability",
  "Cultural Experiences",
  "Press",
  "Blog",
  "Contact Us",
];

const socials: { label: string; href: string; Icon: IconType }[] = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "X", href: "#", Icon: FaXTwitter },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "YouTube", href: "#", Icon: FaYoutube },
  { label: "Pinterest", href: "#", Icon: FaPinterestP },
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "Threads", href: "#", Icon: FaThreads },
];

export default function Footer() {
  return (
    <footer className="bg-[#b90046] text-white">
      <div className="bg-[#d12d48]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-stretch justify-between gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm font-extrabold uppercase tracking-wide sm:text-base">
            Get Our Newsletter
          </p>
          <form
            action="#"
            className="flex w-full max-w-xl overflow-hidden rounded-sm bg-white sm:max-w-md lg:max-w-lg"
          >
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="min-w-0 flex-1 px-4 py-2.5 text-sm text-ink outline-none placeholder:text-[#7eb8d4]"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-2 bg-[#00aee6] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
            >
              Sign Up
              <span aria-hidden>▶</span>
            </button>
          </form>
        </div>
      </div>

      {/* Main columns */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-12">
        <div className="lg:col-span-3">
          <Link href="/" className="inline-block">
            <Image
              src="/logos/white.svg"
              alt="Karibu"
              width={160}
              height={60}
              unoptimized
              className="h-12 w-auto sm:h-14"
            />
          </Link>
          <div className="mt-5 flex flex-wrap gap-0 overflow-hidden rounded-sm bg-[#00aee6]">
            {socials.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center text-white transition-colors hover:bg-[#0099cc]"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>

        <div className="text-sm leading-relaxed text-white/95 lg:col-span-3">
          <p>CMG Proximity Offices</p>
          <p>General Mathenge Drive</p>
          <p>Westlands</p>
          <p>Nairobi, Kenya</p>
          <p className="mt-2">(254) 114-776 383</p>
        </div>

        <nav aria-label="Explore" className="lg:col-span-3">
          <ul className="space-y-2">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-70 sm:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-3">
          <ul className="space-y-2">
            {companyLinks.map((link) => (
              <li key={link}>
                <Link
                  href="#"
                  className="text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-70 sm:text-sm"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom legal + sponsors */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8 lg:py-10">
          <div className="shrink-0 text-xs text-white sm:text-sm">
            <p>
              © 2026 <span className="font-bold">Karibu</span>™ Online. All
              Rights Reserved.
            </p>
            <p className="mt-1">
              <Link href="#" className="hover:opacity-70">
                Privacy Policy
              </Link>
              {" | "}
              <Link href="#" className="hover:opacity-70">
                Terms of Use
              </Link>
            </p>
          </div>

          <div className="min-w-0 flex-1 lg:max-w-[720px]">
            <p className="mb-4 text-center text-xs text-white sm:text-sm">
              Thank you to our corporate sponsors
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 sm:gap-x-5 lg:gap-x-6">
              <Image
                src="/logos/Magical Kenya Logo-White.png"
                alt="Magical Kenya and Kenya Tourism Board"
                width={200}
                height={56}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <Image
                src="/logos/Ministry of Tourism.jpg"
                alt="Ministry of Tourism and Wildlife"
                width={200}
                height={48}
                className="h-9 w-auto object-contain sm:h-10"
              />
              <Image
                src="/logos/Ministry of Sports.jpg"
                alt="Ministry of Youth Affairs, Creative Economy and Sports"
                width={220}
                height={48}
                className="h-9 w-auto object-contain sm:h-10"
              />
              <Image
                src="/logos/Confederation_of_African_Football_logo.svg.png"
                alt="Confederation of African Football"
                width={56}
                height={56}
                className="h-10 w-auto object-contain sm:h-12"
              />
              <Image
                src="/logos/cropped-FKF-Logo.png"
                alt="Football Kenya Federation"
                width={56}
                height={56}
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
