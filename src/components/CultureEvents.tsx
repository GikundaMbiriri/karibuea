import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    title: "Best Rooftop Bars in Nairobi",
    body: "Skyline views, signature pours, and nights that stretch past midnight — find your perch above the city.",
    image: "/food_images/Horizon-Rooftop-_-Restaurant-Bar-___4030___-1-540x480.webp",
  },
  {
    title: "Where to Dance Till Dawn",
    body: "From intimate clubs to open-air stages, Kenya's nightlife keeps the energy high long after dark.",
    image: "/explore_images/Nightlife2.jpg",
  },
  {
    title: "Bold Looks, Bolder Nights",
    body: "Dress the part and own the room — style tips for nights out across Nairobi and the coast.",
    image: "/things_to_do/15.jpg",
  },
  {
    title: "Street Food After Dark",
    body: "Late-night bites that hit different — follow the aromas to Kenya's best after-hours tables.",
    image: "/things_to_do/22.jpg",
  },
  {
    title: "Weekend Escape Playbook",
    body: "Short breaks with big attitude — beaches, lodges, and city stays for your boldest self.",
    image: "/food_images/Picnic-with-Giraffes-2.webp",
  },
];

export default function CultureEvents() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-xl font-extrabold uppercase tracking-wide text-teal-light sm:mb-12 sm:text-2xl lg:mb-14 lg:text-3xl">
          Be Your Boldest Self
        </h2>
      </div>

      {/* Magenta band; images overlap into white above */}
      <div className="relative mt-8 bg-magenta pb-10 pt-0 sm:mt-10 sm:pb-12 lg:pb-14">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:gap-5 sm:px-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 lg:px-8">
          {cards.map((card) => (
            <article key={card.title} className="flex flex-col">
              <div className="relative -mt-8 mb-4 aspect-square overflow-hidden sm:-mt-10">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <h3 className="mb-3 text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:text-[15px]">
                {card.title}
              </h3>
              <p className="mb-4 flex-1 text-xs leading-relaxed text-white/90">
                {card.body}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Read More
                <span aria-hidden>▸</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
