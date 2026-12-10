import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/explore_images/Midway_01-0191.avif",
    title: "Things to Do",
    body: "Welcome to KENYA! If you're looking for free activities with the kids, or a fun night out on the town, Kenya has so many things to do for your next adventure.",
    href: "/things-to-do",
  },
  {
    image: "/explore_images/Mariano-0040-1440x960.avif",
    title: "Food & Drink",
    body: "Kenya is a blend of international cultures mixed with the tried and true flavors of the world and it shows in the amazing variety of dining options spread throughout the country.",
    href: "/food-drink",
  },
  {
    image: "/explore_images/Hilton-Anatole-JadeWaters-2.avif",
    title: "Hotels & Lodges",
    body: "From budget camps to boutique hotels and luxurious safari lodges, with world-class hospitality options, you'll have no trouble finding the perfect place to get pampered.",
    href: "#",
  },
  {
    image: "/explore_images/Nightlife1.jpg",
    title: "Nightlife",
    body: "Where will the night take us? Nah, where will we take the night? Wherever the night takes you, Nairobi will put some spontaneity in your step.",
    href: "/nightlife",
  },
] as const;

export default function ExploreMoreToExplore() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <h2 className="mb-8 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:px-10 sm:text-3xl lg:mb-12 lg:px-16 lg:text-4xl">
        More to Explore
      </h2>

      {/* Full-bleed 2×2 — same pattern as ThingsToDoMoreToExplore */}
      <div className="relative grid w-full grid-cols-1 sm:grid-cols-2">
        {tiles.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="group relative aspect-[5/4] min-h-[260px] overflow-hidden sm:min-h-[300px] lg:aspect-[6/5] lg:min-h-[340px]"
          >
            <Image
              src={tile.image}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-[#00aee6]/70"
              aria-hidden
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-12">
              <h3 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl lg:text-4xl">
                {tile.title}
              </h3>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-white/95 sm:mt-4 sm:text-sm lg:text-[15px]">
                {tile.body}
              </p>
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

function CenterMark() {
  return (
    <svg
      viewBox="0 0 70 96"
      className="h-20 w-16 drop-shadow-lg sm:h-24 sm:w-[5.5rem] lg:h-32 lg:w-[7.25rem]"
      aria-hidden
    >
      {/* Swallowtail banner — notch on the right */}
      <path fill="#b00058" d="M0 0h58L32 48l26 48H0V0z" />
      {/* Long shadow on star (offset top-left) */}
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
