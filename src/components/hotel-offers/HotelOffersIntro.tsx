import Link from "next/link";

const crumbs = [
  { href: "/", label: "Home" },
  { href: "/plan", label: "Plan Your Trip" },
  { href: "/plan#where-to-stay", label: "Where to Stay" },
  { href: "/hotel-offers", label: "Hotel Offers", current: true },
];

export default function HotelOffersIntro() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="pl-4 sm:pl-8 lg:pl-12 xl:pl-[8%]">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#00aee6] sm:text-sm">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {i > 0 ? (
                    <span aria-hidden className="text-[#00aee6]/70">
                      &gt;
                    </span>
                  ) : null}
                  {crumb.current ? (
                    <span
                      aria-current="page"
                      className="font-bold text-[#006d91]"
                    >
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-opacity hover:opacity-70"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h2 className="mb-4 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-5 sm:text-4xl lg:text-[2.75rem]">
            Hotel Offers
          </h2>

          <div className="max-w-[40rem] space-y-4 text-sm leading-relaxed text-[#00aee6] sm:text-base lg:max-w-[44rem] lg:leading-7">
            <p>
              Book your trip to Kenya now and save on your stay with the best
              hotel deals in the region before they&apos;re gone.
            </p>
            <p>
              From extended stay savings to staycation offers, use these hotel
              offers from our partners and upgrade your whole dang week!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
