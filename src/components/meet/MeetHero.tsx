import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#venues", label: "Venues & Vendors" },
  { href: "#submit-rfp", label: "Submit RFP" },
  { href: "#services", label: "Meeting & Event Services" },
  { href: "#contact", label: "Contact Sales & Services" },
  { href: "/hotel-offers", label: "Kenya Deals" },
  { href: "#self-contained", label: "Self-Contained Meetings" },
];

export default function MeetHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/meet_images/4623816898082841958.jpeg"
          alt=""
          fill
          priority
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold uppercase leading-[0.92] tracking-wide text-white">
              <span className="block">Meetings</span>
              <span className="block">&amp; Events</span>
            </h1>
          </div>
        </div>
      </div>

      <nav aria-label="Meet categories" className="w-full bg-[#00aee6]">
        <div className="mx-auto max-w-[1400px] px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <ul className="flex w-full items-center justify-between gap-x-5 overflow-x-auto sm:gap-x-6 lg:gap-x-8">
            {categoryLinks.map((link) => (
              <li key={link.label} className="shrink-0">
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-[12px] font-medium tracking-wide text-white transition-opacity hover:opacity-80 sm:text-[13px] lg:text-sm"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
