import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#weekend-picks", label: "Weekend Picks" },
  { href: "#annual-events", label: "Annual Events" },
  { href: "#free-events", label: "Free Events" },
  { href: "#seasonal-events", label: "Seasonal Events" },
  { href: "#family-events", label: "Family Events" },
  { href: "#exhibitions", label: "Exhibitions & Expos" },
  { href: "/events/submit", label: "Submit Your Event", emphasize: true },
];

export default function EventsHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[68vh] min-h-[480px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[85vh] lg:min-h-[640px]">
        <Image
          src="/events_images/24079-Jon_Batiste_3_-_photo_by_Jay_Simon-1-1200x800-5b2df79.avif"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-wide text-[#e8e8e6]">
              <span className="block">Kenya</span>
              <span className="block">Events</span>
            </h1>
          </div>
        </div>
      </div>

      <nav
        aria-label="Event categories"
        className="w-full bg-[#00aee6]"
      >
        <ul className="mx-auto flex max-w-[1400px] items-stretch gap-x-5 overflow-x-auto px-4 py-3.5 sm:gap-x-6 sm:px-6 sm:py-4 lg:gap-x-8 lg:px-8">
          {categoryLinks.map((link) => (
            <li key={link.label} className="shrink-0">
              <Link
                href={link.href}
                className={`block whitespace-nowrap text-[11px] uppercase tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs lg:text-[13px] ${
                  link.emphasize ? "font-extrabold" : "font-medium"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
