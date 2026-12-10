import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/food_images/Crown-Block-CB-Texas-Style-Hot-Seafood.jpeg",
    title: "Savory Meats. Tasty Treats.",
    body: "The Nairobi dining scene has something for every palate. Whether you want the bold Kenyan flavor of flame-grilled nyama choma or perhaps a crisp summer salad, Nairobi chefs and restaurateurs make your dining...",
    href: "/food-drink",
    className:
      "min-h-[240px] sm:col-start-1 sm:row-start-1 sm:row-span-2 sm:min-h-[220px] lg:min-h-[260px]",
  },
  {
    image: "/night_life/868245117589385791.jpeg",
    title: "The Craftiest Cocktail Bars in Nairobi",
    body: "While it's no secret Nairobi is a hub for craft cocktails, these are the bars shaking things up...",
    href: "#cocktails",
    className:
      "min-h-[240px] sm:col-start-1 sm:row-start-3 sm:row-span-2 sm:min-h-[220px] lg:min-h-[260px]",
  },
  {
    image: "/night_life/s_BowlGames-Bar-Area-.jpeg",
    title: "10 Fan-Tastic Sports Bars",
    body: "Watching the game is better in Kenya. Get these lively sports bars. Whether you're cheering on Harambee Stars, Shujaa, Manchester United, Arsenal, or any of your favorite teams, catching the game at any...",
    href: "#sports-bars",
    className:
      "min-h-[240px] sm:col-start-1 sm:row-start-5 sm:row-span-2 sm:min-h-[220px] lg:min-h-[260px]",
  },
  {
    image: "/night_life/VISIT_DALLAS_OMNI-POOL_0586-2001x1334-158867e.jpeg",
    title: "Best Rooftop Bars in Nairobi",
    body: "You can't say no to a good drink and a great view. Here are the best rooftop bars in Nairobi. Step up to the roof under that beautiful city skyline and relax...",
    href: "#rooftops",
    className:
      "min-h-[280px] sm:col-start-2 sm:row-start-1 sm:row-span-3 sm:min-h-[340px] lg:min-h-[400px]",
  },
  {
    image: "/night_life/big-d-holiday-sippin-santa-bar-1T8A0198.jpeg",
    title: "The Best Local Joints in Nairobi",
    body: "Discover where the locals go night after night.",
    href: "#joints",
    className:
      "min-h-[280px] sm:col-start-2 sm:row-start-4 sm:row-span-3 sm:min-h-[340px] lg:min-h-[400px]",
  },
];

export default function NightlifeMoreToExplore() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <h2 className="mb-8 px-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:px-10 sm:text-3xl lg:mb-12 lg:px-16 lg:text-4xl">
        More to Explore
      </h2>

      {/* Full-bleed mosaic — left 3 tiles, right 2 taller tiles */}
      <div className="relative grid w-full grid-cols-1 sm:grid-cols-2 sm:grid-rows-6">
        {tiles.map((tile) => (
          <ExploreTile key={tile.title} {...tile} />
        ))}

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <CenterMark />
        </div>
      </div>
    </section>
  );
}

function ExploreTile({
  image,
  title,
  body,
  href,
  className,
}: {
  image: string;
  title: string;
  body: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden ${className ?? ""}`}
    >
      <Image
        src={image}
        alt=""
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-[#00aee6]/70" aria-hidden />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-10">
        <h3 className="text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:text-xl lg:text-2xl">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-white/95 sm:mt-4 sm:text-sm">
          {body}
        </p>
      </div>
    </Link>
  );
}

/** Same swallowtail + star mark as ExploreMoreToExplore */
function CenterMark() {
  return (
    <svg
      viewBox="0 0 70 96"
      className="h-20 w-16 drop-shadow-lg sm:h-24 sm:w-[5.5rem] lg:h-32 lg:w-[7.25rem]"
      aria-hidden
    >
      <path fill="#b00058" d="M0 0h58L32 48l26 48H0V0z" />
      <path
        fill="#6e003a"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
        transform="translate(-2.2 -2.2)"
      />
      <path
        fill="#fff"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
      />
    </svg>
  );
}
