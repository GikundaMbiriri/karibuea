import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/things_to_do/23.jpg",
    title: "Events",
    body: "Thanks to our partners across the country, our calendar includes everything happening in town now and in the coming months!",
    href: "/events",
    overlay: "cyan",
  },
  {
    image: "/things_to_do/24.jpg",
    title: "Food & Drink",
    body: "Kenya is a vibrant blend of international cultures mixed with the rich, authentic flavors of East Africa, and it shows in the amazing variety of dining options spread throughout our cities.",
    href: "/food-drink",
    overlay: "dark",
  },
  {
    image: "/things_to_do/25.jpg",
    title: "Hotels & Lodges",
    body: "From budget camps to boutique hotels and luxurious safari lodges, with world-class hospitality options, you'll have no trouble finding the perfect place to get pampered.",
    href: "#",
    overlay: "dark",
  },
  {
    image: "/things_to_do/26.jpg",
    title: "Plan Your Trip",
    body: "In Kenya, we welcome you with warmth, unmatched natural beauty, and a true spirit of adventure. Why? Because Magical Kenya stays with you forever.",
    href: "#",
    overlay: "cyan",
  },
] as const;

export default function ThingsToDoMoreToExplore() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <h2 className="mb-8 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:px-10 sm:text-3xl lg:mb-12 lg:px-16 lg:text-4xl">
        More to Explore
      </h2>

      {/* Full-bleed 2×2 — no side gutters */}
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
              className={`absolute inset-0 transition-colors duration-300 ${
                tile.overlay === "cyan"
                  ? "bg-[#00aee6]/70 group-hover:bg-[#00aee6]/80"
                  : "bg-black/40 group-hover:bg-[#00aee6]/55"
              }`}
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

        {/* Magenta mark + white star at the four-tile cross */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <CenterMark />
        </div>
      </div>
    </section>
  );
}

function CenterMark() {
  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center bg-magenta shadow-lg sm:h-[4.5rem] sm:w-[4.5rem] lg:h-24 lg:w-24"
      aria-hidden
    >
      <span className="text-[2.75rem] font-extrabold leading-none text-white sm:text-[3.25rem] lg:text-[4.25rem]">
        K
      </span>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 fill-white sm:right-2 sm:h-5 sm:w-5 lg:right-2.5 lg:h-6 lg:w-6"
      >
        <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" />
      </svg>
    </div>
  );
}
