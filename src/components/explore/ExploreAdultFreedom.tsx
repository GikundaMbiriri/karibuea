import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Girls_Champagne_Brunch-0042.avif",
    title: "Bachelorette Weekend Guide",
    body: "Leave the boys at home and indulge and spoil yourself!",
    cta: "Upgrade the Whole Dang Weekend",
  },
  {
    image: "/explore_images/Community-Beer-Co.-Beer-Garden.avif",
    title: "Bachelor Weekend Guide",
    body: "Fresh eats, cold drinks and enough sports to get your adrenaline going well into the night.",
    cta: "Boys Trip",
  },
  {
    image: "/explore_images/Ferris_Wheel-0018-1440x960.avif",
    title: "Couples Weekend Guide",
    body: "No kids, just you and your better half.",
    cta: "Ready the Romance",
  },
  {
    image: "/explore_images/Mariano-0040-1440x960.avif",
    title: "All About Beer",
    body: "Get a fresh taste of the Safari Country at these big and bold breweries.",
    cta: "Read More",
  },
  {
    image: "/explore_images/Nightlife1.jpg",
    title: "Mara Dawa",
    body: "There's no better way to find the ultimate combination of tequila, lime and salt than the world-famed Mara Dawa concoction.",
    cta: "The Mara Dawa",
  },
];

const topRow = cards.slice(0, 3);
const bottomRow = cards.slice(3);

export default function ExploreAdultFreedom() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-10 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-12 sm:text-2xl lg:mb-14 lg:text-3xl">
          Adult Freedom Experiences
        </h2>

        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-16">
          {topRow.map((card) => (
            <AdultCard key={card.title} card={card} />
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-14 lg:mt-16 lg:grid-cols-12 lg:gap-x-6">
          {bottomRow.map((card, i) => (
            <div
              key={card.title}
              className={`lg:col-span-4 ${i === 0 ? "lg:col-start-3" : ""}`}
            >
              <AdultCard card={card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdultCard({
  card,
}: {
  card: (typeof cards)[number];
}) {
  return (
    <article className="flex h-full flex-col">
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
        href="#"
        className="mt-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
      >
        {card.cta}
        <span aria-hidden>▶</span>
      </Link>
    </article>
  );
}
