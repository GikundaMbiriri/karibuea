import Link from "next/link";

const footerLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Use" },
  { href: "#", label: "Terms and Conditions for Online Sales" },
];

export default function StoreFooter() {
  return (
    <footer
      id="shipping"
      className="bg-[#00aee6] px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-10"
    >
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <div>
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-wide sm:text-sm">
            Menu
          </h2>
          <ul className="space-y-1.5">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[11px] uppercase tracking-wide underline underline-offset-2 transition-opacity hover:opacity-80 sm:text-xs"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="max-w-xs text-[11px] leading-relaxed sm:text-xs sm:leading-5">
          Please note: Shipping is currently only available in select countries
          at this time.
        </p>
      </div>
    </footer>
  );
}
