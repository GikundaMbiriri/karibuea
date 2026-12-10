import Image from "next/image";
import Link from "next/link";

const rows = [
  {
    title: "Accessible Travel",
    body: "Discover Kenya through our commitment to accessible travel, featuring wheelchair-friendly attractions, ADA-compliant accommodations and inclusive experiences that ensure every visitor can fully enjoy our city's rich offerings.",
    cta: "Discover",
    href: "#accessible",
    image: "/explore_images/MH_DALMU_ADA_Tub_Shower_Combo-1440x960.avif",
    side: "left" as const,
  },
  {
    title: "Sustainable Travel",
    body: "Explore Kenya sustainably by enjoying our green spaces, utilizing our public transit system, and supporting eco-friendly local businesses, ensuring your visit leaves a positive impact on our vibrant country.",
    cta: "Learn More",
    href: "#sustainable",
    image: "/explore_images/downtown_klyde_warren_park_drone_2022-1.avif",
    side: "right" as const,
  },
];

export default function ExploreAccessibleSustainable() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 sm:gap-4">
        {rows.map((row) => (
          <div
            key={row.title}
            className="relative h-[320px] w-full overflow-hidden sm:h-[360px] lg:h-[400px]"
          >
            <Image
              src={row.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />

            <div
              className={`absolute inset-y-0 flex w-[88%] max-w-[400px] flex-col justify-between bg-[#9C2A95]/90 px-7 py-9 text-white backdrop-blur-[1px] sm:w-[42%] sm:max-w-[440px] sm:px-9 sm:py-11 lg:w-[38%] lg:px-11 lg:py-12 ${
                row.side === "left" ? "left-0" : "right-0"
              }`}
            >
              <div>
                <h2 className="mb-4 text-xl font-extrabold uppercase leading-tight tracking-wide sm:mb-5 sm:text-2xl lg:text-3xl">
                  {row.title}
                </h2>
                <p className="text-xs leading-relaxed text-white/95 sm:text-sm lg:text-base lg:leading-7">
                  {row.body}
                </p>
              </div>
              <Link
                href={row.href}
                className="mt-8 inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
              >
                {row.cta}
                <span aria-hidden>▶</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
