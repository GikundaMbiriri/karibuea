import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/explore_images/Midway_01-0191.avif",
    title: "Transportation & Accessibility",
    body: "With two major international airports—including Jomo Kenyatta International Airport (JKIA), East Africa's premier aviation hub—Kenya is globally connected with daily direct flights from hundreds of destinations worldwide. Moving across the country is just as seamless, thanks to a robust network of domestic flights originating from Wilson Airport to our coastal towns and safari circuits, alongside the scenic Madaraka Express SGR train.",
    href: "/plan",
    overlay: "cyan" as const,
  },
  {
    image: "/explore_images/playground-splash-pad-hilton-anatole-IMG_9633.avif",
    title: "Travel Inclusion & Hospitality",
    body: "Kenya is world-renowned for its warm Karibu spirit, welcoming visitors and event attendees of all abilities. We believe every traveler should explore our vibrant cities and pristine wilderness confidently, knowing our local communities are ready to make your stay accessible, safe, and unforgettable.",
    href: "/plan",
    overlay: "dark" as const,
  },
  {
    image: "/tourist_with_green_car.jpg",
    title: "Safari Experience",
    body: "Your bags are packed, your leave days are approved, and the house sitter is booked. It's time to secure your park passes, book your 4x4 safari vehicles and experience the incredible wildlife and culture that make Kenya a bucket-list destination!",
    href: "/things-to-do",
    overlay: "dark" as const,
  },
  {
    image: "/food_images/Beach Photo.jpg",
    title: "Weather & Seasons",
    body: "Kenya's equatorial climate offers predictably pleasant weather all year round! Whether you are tracking the Great Migration during the cooler dry season, enjoying the lush green landscapes of the delta, or soaking up the sun on the white sands of Diani Beach, an unforgettable outdoor adventure is always waiting for you.",
    href: "/plan",
    overlay: "dark" as const,
  },
];

export default function HotelOffersTripTools() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <h2 className="mb-8 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:px-10 sm:text-3xl lg:mb-12 lg:px-16 lg:text-4xl">
        More Trip Planning Tools
      </h2>

      <div className="relative grid w-full grid-cols-1 sm:grid-cols-2">
        {tiles.map((tile) => (
          <Link
            key={tile.title}
            href={tile.href}
            className="group relative aspect-[5/4] min-h-[280px] overflow-hidden sm:min-h-[320px] lg:aspect-[6/5] lg:min-h-[360px]"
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
                  ? "bg-[#00aee6]/65 group-hover:bg-[#00aee6]/75"
                  : "bg-black/40 group-hover:bg-[#00aee6]/55"
              }`}
              aria-hidden
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-12">
              <h3 className="text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:text-xl lg:text-2xl xl:text-3xl">
                {tile.title}
              </h3>
              <p className="mt-3 max-w-md text-[11px] leading-relaxed text-white/95 sm:mt-4 sm:text-xs lg:text-sm lg:leading-6">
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
