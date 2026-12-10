import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    type: "image" as const,
    image: "/food_images/7reasons_1.webp",
    title: "Nyama Choma Joints",
  },
  {
    type: "image" as const,
    image: "/food_images/oddfellows.jpeg",
    title: "Coffee Shops Sip Around Kenya",
  },
  {
    type: "image" as const,
    image: "/food_images/18214314927276346006.jpeg",
    title: "The Best Breweries",
  },
  {
    type: "text" as const,
    image: "/food_images/7reasons_1.webp",
    title: "The 20 Best Nyama Choma Joints in Nairobi",
    body: "Get your meat fix! Nairobi is known for its take on barbeque. From the smoky meats to the savory sides, these Kenyan barbecue joints will satisfy your cravings.",
    cta: "Learn More",
  },
];

export default function FoodDrinkGrid() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="relative grid grid-cols-1 sm:grid-cols-2">
          {tiles.map((tile) =>
            tile.type === "text" ? (
              <article
                key={tile.title}
                className="relative flex aspect-[16/10] min-h-[200px] flex-col items-center justify-center overflow-hidden px-6 py-8 text-center sm:min-h-[220px] sm:px-8 lg:aspect-[2/1] lg:min-h-[240px] lg:px-12"
              >
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0 bg-[#00aee6]/70"
                  aria-hidden
                />
                <div className="relative z-10 flex flex-col items-center">
                  <h3 className="text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-[1.75rem]">
                    {tile.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-[15px]">
                    {tile.body}
                  </p>
                  <Link
                    href="#"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
                  >
                    {tile.cta}
                    <span aria-hidden>▶</span>
                  </Link>
                </div>
              </article>
            ) : (
              <article
                key={tile.title}
                className="relative aspect-[16/10] min-h-[200px] overflow-hidden sm:min-h-[220px] lg:aspect-[2/1] lg:min-h-[240px]"
              >
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/40" aria-hidden />
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-8">
                  <h3 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl lg:text-3xl">
                    {tile.title}
                  </h3>
                </div>
              </article>
            ),
          )}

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
