import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/events_images/BzutgnAIaY-1786064981.jpg",
    title: "Things to Do in Kenya — July 13 to 19",
    body: "Whether you're a local looking for something new or a visitor exploring Kenya for the first time, we've got you covered.",
  },
  {
    image: "/events_images/2048.avif",
    title: "Free Events",
    body: "Here are a selection of free events",
  },
  {
    image: "/events_images/CXESPxKQOT-1776859829.jpg",
    title: "Family Events",
    body: "Need some ideas on how to start your family weekend in Kenya? Start with our list of kids events! Kenya has the best events for…",
  },
  {
    image: "/events_images/House-of-Blues-House-of-Blues.jpeg",
    title: "Live Music",
    body: "From raucous shows at The Carnivore Garden to the local band night and every chart-topping in between, the history of African music sho…",
  },
];

export default function EventsListing() {
  return (
    <section id="upcoming" className="scroll-mt-28 bg-white pt-8 sm:pt-10 lg:pt-12">
      <div className="mx-auto flex max-w-[1400px] justify-end px-4 sm:px-6 lg:px-8">
        <Link
          href="#"
          aria-label="See more highlights"
          className="mb-3 text-2xl font-light leading-none text-ink/50 transition-opacity hover:opacity-70 sm:mb-4 sm:text-3xl"
        >
          ›
        </Link>
      </div>

      {/* Continuous cyan band; images overlap into the white above */}
      <div className="relative bg-[#00aee6] pb-10 pt-0 sm:pb-12 lg:pb-14">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:gap-3 sm:px-6 lg:grid-cols-4 lg:gap-3 lg:px-8">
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
              <div className="flex flex-1 flex-col px-1 sm:px-2 lg:pl-3 lg:pr-1">
                <h3 className="mb-3 text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:text-[15px]">
                  {card.title}
                </h3>
                <p className="mb-6 text-xs leading-relaxed text-white/95 sm:text-[13px]">
                  {card.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
                >
                  Read More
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
