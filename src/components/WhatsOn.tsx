import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    title: "Neighborhoods",
    body: "With 20+ neighborhoods of cultural cravings, the only wrong choice is to hold yourself back.",
    cta: "Discover Where the Locals Hang",
    image: "/explore_images/Highland-Park-Village-Night.avif",
  },
  {
    title: "Cultural Experiences",
    body: "In Kenya habari is more than a word, it's a feeling of belonging that runs through every inch of the country. You'll feel it while...",
    cta: "Diverse Kenya",
    image: "/G6.jpg",
  },
  {
    title: "Night Life",
    body: "Where will the night take us? Nah, where will we take the night? Wherever the night takes you, Kenya will put some spontaneous in your...",
    cta: "Find Your Scene",
    image: "/explore_images/Nightlife1.jpg",
  },
  {
    title: "Sustainability",
    body: "Here's a few ways you can experience sustainable travel in Kenya.",
    cta: "A Sustainable Travel Experience",
    image: "/tourist_with_green_car.jpg",
  },
];

export default function WhatsOn() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Header stays in content container on white */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-magenta sm:text-2xl lg:text-[1.75rem]">
          Explore Kenya Your Way
        </h2>
        <Link
          href="#"
          aria-label="See more"
          className="shrink-0 text-2xl font-light leading-none text-magenta transition-opacity hover:opacity-70"
        >
          ›
        </Link>
      </div>

      {/*
        Full-bleed magenta band (edge to edge of the viewport).
        Images overlap upward into the white area above.
      */}
      <div className="relative mt-6 bg-magenta pb-7 pt-0 sm:mt-8 sm:pb-8 lg:pb-9">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-3 lg:px-8">
          {cards.map((card) => (
            <article key={card.title} className="flex flex-col">
              <div className="relative -mt-6 mb-3 aspect-[16/10] overflow-hidden sm:-mt-8">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-white sm:text-base">
                {card.title}
              </h3>
              <p className="mb-4 flex-1 text-xs leading-relaxed text-white/95 sm:text-[13px]">
                {card.body}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-[11px]"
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
