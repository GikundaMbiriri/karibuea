import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/K40.jpg",
    title: "CAF AFCON 2027™",
    body: "Kenya is shining in the global spotlight as CAF announced the AFCON 2027™ final will be played at Talanta Stadium (Raila Odinga Stadium). Overall, Kenya will host twelve matches of the most prestigious sports and entertainment event in Africa, more than any other host city.",
    cta: "The Beautiful Game Comes to Kenya",
  },
  {
    image: "/K41.jpg",
    title: "Sports & Recreation",
    body: "Set your superfan free—the louder and prouder the better. Because you don't have to be from Kenya to feel that full-throated whole-game-on-your-feet spirit.",
    cta: "Get in the Game",
  },
];

export default function SportsFeature() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Full-bleed teal; images overlap into white above */}
      <div className="relative mt-8 bg-teal pb-8 pt-0 sm:mt-10 sm:pb-10 lg:pb-12">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-10 lg:gap-16 lg:px-8 xl:gap-20">
          {cards.map((card) => (
            <article key={card.title} className="flex flex-col">
              <div className="relative -mt-8 mb-5 aspect-[16/10] overflow-hidden sm:-mt-10 sm:mb-6">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <h2 className="mb-3 text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                {card.title}
              </h2>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-white/95 sm:text-base">
                {card.body}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80"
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
