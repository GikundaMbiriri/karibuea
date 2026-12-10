import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#where-to-stay", label: "Where to Stay" },
  { href: "#hotel-offers", label: "Hotel Offers" },
  { href: "#transportation", label: "Transportation" },
  { href: "#nairobi-city", label: "Nairobi City" },
  { href: "#travel-trade", label: "Travel Trade" },
  { href: "#weather", label: "Weather" },
  { href: "#itineraries", label: "Itineraries" },
  { href: "#visitor-services", label: "Visitor Services" },
];

export default function PlanHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/plan_images/Cidercade-People-playing-Skeeball.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="max-w-[10ch] text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold uppercase leading-[0.95] tracking-wide text-white">
              Plan on Kenya
            </h1>
          </div>
        </div>
      </div>

      <nav aria-label="Plan categories" className="w-full bg-[#00aee6]">
        <div className="mx-auto max-w-[1400px] px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <ul className="flex w-full items-center justify-between gap-x-4 overflow-x-auto">
            {categoryLinks.map((link) => (
              <li key={link.label} className="shrink-0">
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-[11px] font-medium tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs lg:text-[13px]"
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
