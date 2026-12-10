import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Arboretum-2G4A0745.avif",
    title: "How to Spend a Day in Nairobi",
    body: "Only have a day? Half day? Hours? Here's how to make the most of your time in Nairobi.",
    cta: "Ready? Set. Go!",
    href: "#day-in-nairobi",
  },
  {
    image: "/explore_images/Art-Park-Trinity-Groves-Outdoor-Space.avif",
    title: "24 Hours in Nairobi, East Africa's Hub",
    body: "You could spend an entire day in East Africa's Number 1 Tourism City. But, if you're limited on time, here's how to cram it all in one day.",
    cta: "The City's Cultural Aura Awaits",
    href: "#24-hours",
  },
];

export default function ExploreTightTimeline() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
          On a Tight Timeline
        </h2>
      </div>

      {/* Full-bleed purple; images straddle white above and purple below */}
      <div className="relative mt-14 bg-[#9C2A95] pb-12 pt-0 sm:mt-16 sm:pb-14 lg:mt-20 lg:pb-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:gap-6 sm:px-10 lg:gap-8 lg:px-16">
          {cards.map((card) => (
            <article key={card.title} className="flex h-full flex-col">
              <div className="relative -mt-10 mb-5 aspect-[16/10] w-full shrink-0 overflow-hidden sm:-mt-12 sm:mb-6 lg:-mt-16 lg:mb-7">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-0.5">
                <h3 className="mb-3 text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:mb-4 sm:text-lg lg:text-xl">
                  {card.title}
                </h3>
                <p className="mb-6 max-w-lg text-xs leading-relaxed text-white/95 sm:mb-8 sm:text-sm lg:text-[15px] lg:leading-7">
                  {card.body}
                </p>
                <Link
                  href={card.href}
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
