import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#visitors-guide", label: "Official Visitors Guide" },
  { href: "#destinations", label: "Destinations" },
  { href: "#experiences", label: "Experiences" },
  { href: "#history", label: "History" },
  { href: "#sustainability", label: "Sustainability" },
  { href: "/things-to-do", label: "Things to do in Kenya" },
  { href: "#free", label: "Free Things To Do" },
];

export default function ExploreHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/explore_images/Explore Cover image.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_30%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold uppercase leading-[0.95] tracking-wide text-white">
              Explore
            </h1>
          </div>
        </div>
      </div>

      <nav aria-label="Explore categories" className="w-full bg-[#9C2A95]">
        <div className="mx-auto max-w-[1400px] px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <ul className="flex w-full items-center justify-between gap-x-3 overflow-x-auto">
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
