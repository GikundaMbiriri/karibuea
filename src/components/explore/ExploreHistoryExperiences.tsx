import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/1920x1080-Old-Red-2.avif",
    title: "History",
    body: "From our humble beginnings as a trading post, to our emergence as a global city known for our booming economy, diverse culture, and welcoming atmosphere, explore the storied history of Kenya!",
    cta: "Step Back in Time",
    href: "#history",
  },
  {
    image: "/explore_images/Fair-Park-Tenor-Statue-Esplanade.avif",
    title: "Nairobi Architecture Tour",
    body: "From newer marvels like the Museum of Illusion to Nairobi skyline icons like KICC Tower, the magnificent builds of this tour will keep you looking up for hours.",
    cta: "Take in the Sights",
    href: "#architecture",
  },
  {
    image: "/explore_images/Transportation-McKinney-Avenue-Trolley_rgb_l.avif",
    title: "SGR Railride Itinerary",
    body: "Hop on and off as you please, immersing yourself in a seamless blend of culture, history, relaxation, and Kenyan hospitality, all for a small fee.",
    cta: "All Aboard!",
    href: "#sgr",
  },
];

export default function ExploreHistoryExperiences() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-10 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-12 sm:text-2xl lg:mb-14 lg:text-3xl">
          History Experiences
        </h2>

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
              <p className="mb-5 text-xs leading-relaxed text-[#00aee6]/90 sm:mb-6 sm:text-[13px]">
                {card.body}
              </p>
              <Link
                href={card.href}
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
