import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    image: "/events_images/ThOy1LB9ew-1784626473.jpg",
    title: "Things to Do",
    body: "Welcome to Kenya! If you're looking for free activities with the kids, or a fun night out on the town, Kenya has so many things to do for your next adventure.",
    cta: "Read More",
    overlay: "teal",
  },
  {
    image:
      "/events_images/blankets-wine-festival-celebrates-16-years-with-uk-debut-default.jpeg",
    title: "Food & Drink",
    overlay: "dark",
  },
  {
    image: "/events_images/6471914356734139084.jpeg",
    title: "Hotels",
    overlay: "dark",
  },
  {
    image: "/events_images/2048.avif",
    title: "Plan Your Trip",
    overlay: "dark",
  },
] as const;

export default function EventsExploreKenya() {
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-3xl lg:mb-12 lg:text-4xl">
          Explore Kenya
        </h2>

        <div className="relative grid grid-cols-1 sm:grid-cols-2">
          {tiles.map((tile) => (
            <article
              key={tile.title}
              className="relative aspect-[5/4] min-h-[260px] overflow-hidden sm:min-h-[300px] lg:aspect-[6/5] lg:min-h-[340px]"
            >
              <Image
                src={tile.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div
                className={`absolute inset-0 ${
                  tile.overlay === "teal"
                    ? "bg-gradient-to-br from-teal/80 via-[#00aee6]/75 to-teal-deep/70"
                    : "bg-black/35"
                }`}
                aria-hidden
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-12">
                <h3 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl lg:text-4xl">
                  {tile.title}
                </h3>
                {"body" in tile && tile.body ? (
                  <>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-[15px] lg:text-base">
                      {tile.body}
                    </p>
                    <Link
                      href="/things-to-do"
                      className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:mt-6 sm:text-sm"
                    >
                      {tile.cta}
                      <span aria-hidden>▶</span>
                    </Link>
                  </>
                ) : null}
              </div>
            </article>
          ))}

          {/* Center emblem where the four tiles meet */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
            <KaribuMark />
          </div>
        </div>
      </div>
    </section>
  );
}

function KaribuMark() {
  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center bg-magenta shadow-lg sm:h-[4.5rem] sm:w-[4.5rem] lg:h-24 lg:w-24"
      aria-hidden
    >
      <span className="font-extrabold leading-none text-white text-[2.75rem] sm:text-[3.25rem] lg:text-[4.25rem]">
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
