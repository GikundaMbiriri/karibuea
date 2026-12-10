import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Shopping-0318.avif",
    title: "Pampered Getaway Guide",
    body: "Listen – you deserve to take that trip you've been dream-boarding for years now.",
    cta: "Start Your Shopping Splurge",
  },
  {
    image: "/explore_images/The-Adolphus-Pool-1T8A9307-2.avif",
    title: "Luxury Solo Travel in Kenya",
    body: "Poolside is calling. It's time to take a bougie break from the world.",
    cta: "Table for One",
  },
  {
    image: "/explore_images/Highland-Park-Village-Night.avif",
    title: "How to Spend a Day in Multiple Shopping Venues",
    body: "Kenya is where influencers get their influence influenced. Spoil yourself for an afternoon in Africa's leading shopping centers.",
    cta: "Shop 'Till You Drop",
  },
];

export default function ExploreLuxuryExperiences() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex items-start justify-between gap-4 sm:mb-12 lg:mb-14">
          <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
            Luxury Experiences
          </h2>
          <div className="flex shrink-0 items-center gap-2 -mt-1 sm:-mt-2">
            <button
              type="button"
              aria-label="Previous"
              className="px-0.5 text-3xl font-light leading-none text-[#00aee6] transition-opacity hover:opacity-70 lg:text-4xl"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              className="px-0.5 text-3xl font-light leading-none text-[#00aee6] transition-opacity hover:opacity-70 lg:text-4xl"
            >
              ›
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-6">
          {cards.map((card) => (
            <article key={card.title} className="flex h-full flex-col">
              <div className="relative mb-4 aspect-[16/10] w-full shrink-0 overflow-hidden sm:mb-5">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:mb-3 sm:text-[15px]">
                {card.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-ink/80 sm:mb-5 sm:text-[13px]">
                {card.body}
              </p>
              <Link
                href="#luxury"
                className="mt-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
              >
                {card.cta}
                <span aria-hidden>▶</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
