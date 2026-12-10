import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Ferris_Wheel-0018-1440x960.avif",
    title: "Family Fun Guide",
    body: "From wildlife encounters to parks and play spaces, Kenya is packed with ways for every age to explore together.",
    cta: "Adventure Awaits",
  },
  {
    image: "/explore_images/T.-rex.avif",
    title: "Epic Indoor Things to Do with Kids",
    body: "Rain or shine, keep the day going with museums, aquariums, and hands-on experiences the whole crew will love.",
    cta: "Explore the Outdoors",
  },
  {
    image: "/explore_images/Hilton-Anatole-JadeWaters-2.avif",
    title: "10 Things to Do with Older Kids",
    body: "Bigger thrills, cooler stays, and itineraries that keep teens engaged from morning splash to evening lights.",
    cta: "Be the Hero of Your Trip",
  },
  {
    image: "/explore_images/Arboretum-2G4A0745.avif",
    title: "Family Friendly Hotels",
    body: "Find stays that welcome kids and pets alike — spacious rooms, easy amenities, and room to roam.",
    cta: "Freedom for Furry Friends",
  },
];

export default function ExploreFamilyExperiences() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-4 px-6 sm:px-10 lg:px-16">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
          Family Experiences
        </h2>
        <Link
          href="#"
          aria-label="See more family experiences"
          className="text-2xl font-light leading-none text-[#00aee6] transition-opacity hover:opacity-70 sm:text-3xl"
        >
          ›
        </Link>
      </div>

      {/* Continuous purple band; images overlap the white above */}
      <div className="relative mt-14 bg-[#9C2A95] pb-10 pt-0 sm:mt-16 sm:pb-12 lg:mt-20 lg:pb-14">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 sm:gap-4 sm:px-10 lg:grid-cols-4 lg:gap-5 lg:px-16">
          {cards.map((card) => (
            <article key={card.title} className="flex h-full flex-col">
              <div className="relative -mt-6 mb-4 aspect-[4/3] w-full shrink-0 overflow-hidden sm:-mt-8 sm:mb-5 lg:-mt-10">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-0.5">
                <h3 className="mb-3 text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:text-[15px]">
                  {card.title}
                </h3>
                <p className="mb-5 text-xs leading-relaxed text-white/95 sm:text-[13px]">
                  {card.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
                >
                  {card.cta}
                  <span aria-hidden>▶</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
