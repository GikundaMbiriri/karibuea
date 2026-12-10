import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/plan_images/istockphoto-2195693214-612x612.jpg",
    title: "Nairobi City",
    href: "#nairobi-city",
  },
  {
    image: "/plan_images/Omni-Dallas-Hotel-Patio-Event-State-Fair-DSC_5373.jpg",
    title: "Itineraries",
    href: "#itineraries",
  },
  {
    image: "/plan_images/Klyde-Warren-Park-Skyline-View-with-Food-trucks.jpg",
    title: "Kenya Deals",
    href: "#hotel-offers",
  },
  {
    image: "/plan_images/Cafe-Pacific-Bar-highland-park-vilage-bar.jpeg",
    title: "Things to Do",
    href: "/things-to-do",
  },
] as const;

export default function PlanMoreToExplore() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <h2 className="mb-8 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:px-10 sm:text-3xl lg:mb-12 lg:px-16 lg:text-4xl">
        More to Explore
      </h2>

      {/* Full-bleed 2×2 — flush tiles, swallowtail K at the cross */}
      <div className="relative grid w-full grid-cols-1 sm:grid-cols-2">
        {tiles.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="group relative aspect-[5/4] min-h-[240px] overflow-hidden sm:min-h-[280px] lg:aspect-[16/10] lg:min-h-[300px]"
          >
            <Image
              src={tile.image}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0 bg-black/35 transition-colors duration-300 group-hover:bg-[#00aee6]/65"
              aria-hidden
            />
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-8 lg:px-12">
              <h3 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl lg:text-4xl">
                {tile.title}
              </h3>
            </div>
          </Link>
        ))}

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <CenterMark />
        </div>
      </div>
    </section>
  );
}

/** Magenta swallowtail banner + white star — matches Explore / Nightlife */
function CenterMark() {
  return (
    <svg
      viewBox="0 0 70 96"
      className="h-20 w-16 drop-shadow-lg sm:h-24 sm:w-[5.5rem] lg:h-32 lg:w-[7.25rem]"
      aria-hidden
    >
      {/* Swallowtail banner — notch on the right */}
      <path fill="#b00058" d="M0 0h58L32 48l26 48H0V0z" />
      {/* Folded depth on the swallowtail points */}
      <path fill="#6e003a" d="M58 0L32 48l26 48V0z" opacity="0.45" />
      {/* Long shadow on star */}
      <path
        fill="#6e003a"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
        transform="translate(-2.2 -2.2)"
      />
      {/* White star */}
      <path
        fill="#fff"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
      />
    </svg>
  );
}
