import Image from "next/image";
import Link from "next/link";

const leftFeature = {
  image: "/events_images/AJ7qLFzVlC-1785227241.jpg",
  title: "3 Brunch Outings for Drinks & Drag",
  cta: "Get the List",
  footer: "Plan Your Trip",
};

const rightFeatures = [
  {
    image: "/events_images/9884994926442789137.jpeg",
    title: "Music Fans Unite Under the Night Sky",
    cta: "View Events",
  },
  {
    image: "/events_images/mHjxPtvpYC-1784027192.jpg",
    title: "A Classy Lounge & Intimate Concerts",
    cta: "View Events",
  },
];

export default function EventsFeatured() {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-8 sm:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12 lg:gap-3">
          {/* Large left tile — ~2/3 width */}
          <article className="relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:col-span-7 lg:min-h-[560px]">
            <Image
              src={leftFeature.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div
              className="absolute inset-0 bg-black/35"
              aria-hidden
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10">
              <h3 className="max-w-md text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-[1.65rem] lg:leading-snug">
                {leftFeature.title}
              </h3>
              <Link
                href="#"
                className="mt-3 text-xs font-semibold uppercase tracking-widest text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:mt-4 sm:text-sm"
              >
                {leftFeature.cta}
              </Link>
            </div>
            <p className="absolute inset-x-0 bottom-6 text-center text-sm font-extrabold uppercase tracking-wide text-white sm:bottom-8 sm:text-base lg:bottom-10">
              {leftFeature.footer}
            </p>
          </article>

          {/* Stacked right tiles */}
          <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-5">
            {rightFeatures.map((item) => (
              <article
                key={item.title}
                className="relative min-h-[200px] flex-1 overflow-hidden sm:min-h-[230px] lg:min-h-0"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className="absolute inset-0 bg-black/40"
                  aria-hidden
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-8">
                  <h3 className="max-w-sm text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:text-lg lg:text-xl">
                    {item.title}
                  </h3>
                  <Link
                    href="#"
                    className="mt-2 text-xs font-medium uppercase italic tracking-wide text-white transition-opacity hover:opacity-80 sm:mt-3 sm:text-sm"
                  >
                    {item.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

    
      </div>
    </section>
  );
}
