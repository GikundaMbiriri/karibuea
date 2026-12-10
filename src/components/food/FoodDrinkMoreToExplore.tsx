import Image from "next/image";
import Link from "next/link";

export default function FoodDrinkMoreToExplore() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-8 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-3xl lg:mb-12 lg:text-4xl">
          More to Explore
        </h2>

        <div className="relative grid grid-cols-1 sm:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <ExploreTile
            image="/food_images/1991922939402522077.jpeg"
            title="Kenya's Best Local Restaurants: Hidden Gems, Secret Spots, and Treasured Finds"
            overlay="dark"
            href="#"
            className="min-h-[230px] sm:col-start-1 sm:row-start-1 sm:min-h-[260px] lg:min-h-[280px]"
          />

          <ExploreTile
            image="/food_images/Emily-Loving_Lucia.avif"
            title="Events"
            overlay="none"
            href="/events"
            className="min-h-[280px] sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:min-h-0"
          />

          <ExploreTile
            image="/food_images/4P1A6811.webp"
            title="Things to Do"
            overlay="none"
            href="/things-to-do"
            body="Welcome to Kenya! If you're looking for free activities with the kids, or a fun night out on the town, Kenya has so many things to do for your next adventure."
            cta="Read More"
            className="min-h-[200px] sm:col-start-1 sm:row-start-2 sm:min-h-[210px] lg:min-h-[230px]"
          />

          <ExploreTile
            image="/food_images/Beach Photo.jpg"
            title="Destinations"
            overlay="none"
            href="#"
            className="min-h-[280px] sm:col-start-1 sm:row-start-3 sm:row-span-2 sm:min-h-0"
          />

          <ExploreTile
            image="/food_images/The-Hide-03-540x480.webp"
            title="Hotels"
            overlay="none"
            href="#"
            body="From budget to luxury and everything in between, with more than 250,000 hotel rooms you'll have no trouble finding the perfect place to get pampered."
            cta="Read More"
            className="min-h-[180px] sm:col-start-2 sm:row-start-3 sm:min-h-[190px] lg:min-h-[210px]"
          />

          <ExploreTile
            image="/food_images/Picnic-with-Giraffes-2.webp"
            title="Plan Your Trip"
            overlay="none"
            href="#"
            className="min-h-[180px] sm:col-start-2 sm:row-start-4 sm:min-h-[190px] lg:min-h-[210px]"
          />

          <div className="pointer-events-none relative z-20 hidden sm:col-start-2 sm:row-start-3 sm:block">
            <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
              <KaribuMark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExploreTile({
  image,
  title,
  overlay,
  href,
  body,
  cta,
  className,
}: {
  image: string;
  title: string;
  overlay: "none" | "dark";
  href: string;
  body?: string;
  cta?: string;
  className?: string;
}) {
  const overlayClass = overlay === "dark" ? "bg-black/50" : "bg-black/20";
  const longTitle = title.length > 40;

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden ${className ?? ""}`}
    >
      <Image
        src={image}
        alt=""
        fill
        className="object-cover scale-110 transition-transform duration-500 group-hover:scale-100"
        sizes="(max-width: 640px) 100vw, 62vw"
      />
      <div className={`absolute inset-0 ${overlayClass}`} aria-hidden />
      <div
        className="absolute inset-0 bg-[#00aee6]/0 transition-colors duration-300 group-hover:bg-[#00aee6]/55"
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-7 lg:px-9">
        <h3
          className={`font-extrabold uppercase leading-tight tracking-wide text-white ${
            longTitle
              ? "text-base sm:text-lg lg:text-xl"
              : body
                ? "text-xl sm:text-2xl lg:text-3xl"
                : "text-2xl sm:text-3xl lg:text-4xl"
          }`}
        >
          {title}
        </h3>
        {body ? (
          <>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/95 sm:mt-4 sm:text-sm">
              {body}
            </p>
            {cta ? (
              <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white sm:mt-5 sm:text-xs">
                {cta}
                <span aria-hidden>▸</span>
              </span>
            ) : null}
          </>
        ) : null}
      </div>
    </Link>
  );
}

function KaribuMark() {
  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center bg-magenta shadow-lg sm:h-[4.5rem] sm:w-[4.5rem] lg:h-20 lg:w-20"
      aria-hidden
    >
      <span className="text-[2.75rem] font-extrabold leading-none text-white sm:text-[3.25rem] lg:text-[3.75rem]">
        K
      </span>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 fill-white sm:right-2 sm:h-5 sm:w-5 lg:right-2 lg:h-5 lg:w-5"
      >
        <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" />
      </svg>
    </div>
  );
}
