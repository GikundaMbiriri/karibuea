import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/K11.jpg",
    title: "The A to Z of Africa Cup of Nations in Kenya",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying an epic holiday of football in Kenya.",
    cta: "Read More",
  },
  {
    image: "/K12.jpg",
    title: "Kenya Experience Guide Between Matches",
    body: "As the world arrives for the Africa Cup of Nations 2027™, we invite visitors to experience something beyond the matches. Experience Magical Kenya through this Events Guide.",
    cta: "Explore the Events",
  },
  {
    image: "/K13.jpg",
    title: "Best Hotels to Book for Your AFCON Trip",
    body: "Planning your trip to Kenya for this season's AFCON matches? Whether you're in town for one match or the full Pamoja run, finding the right hotel...",
    cta: "Read More",
  },
  {
    image: "/K14.jpg",
    title: "Best Places in Kenya to Watch AFCON 2027",
    body: "Kenya is getting ready for AFCON 2027, the continent's most-watched sporting event which will bring global soccer energy to East Africa for a...",
    cta: "Read More",
  },
];

export default function DualPromo() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Header sits on white */}
      <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-4 px-4 pb-6 sm:px-6 lg:px-8">
        <h2 className="max-w-2xl text-xl font-extrabold uppercase leading-tight tracking-wide text-teal-deep sm:text-2xl lg:text-3xl">
          Kenya Welcomes the World for AFCON 2027™
        </h2>
        <Link
          href="#"
          aria-label="See more"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-teal-deep text-teal-deep transition-colors hover:bg-teal-deep hover:text-white"
        >
          <span aria-hidden className="text-lg leading-none">
            ›
          </span>
        </Link>
      </div>

      {/* Full-bleed teal; images overlap into white above */}
      <div className="relative mt-6 bg-teal-deep pb-10 pt-0 sm:mt-8 sm:pb-12">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
          {cards.map((card) => (
            <article key={card.title} className="flex flex-col">
              <div className="relative -mt-6 mb-4 aspect-[16/10] overflow-hidden sm:-mt-8">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="mb-3 text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:text-base">
                {card.title}
              </h3>
              <p className="mb-4 flex-1 text-xs leading-relaxed text-white/90 sm:text-sm">
                {card.body}
              </p>
              <Link
                href={card.cta === "Explore the Events" ? "/events" : "#"}
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                {card.cta}
                <span aria-hidden>▸</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
