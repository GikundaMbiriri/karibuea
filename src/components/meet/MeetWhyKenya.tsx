import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/meet_images/NBO_2-984x554.jpg",
    title: "Outstanding Airlift",
    body: "With direct flights from over 60 global destinations into Jomo Kenyatta International Airport, getting your delegates to Kenya is seamless — and Wilson Airport connects the coast and safari circuits in hours.",
  },
  {
    image: "/meet_images/the-adolphus-hotel-downtown-1T8A9406.jpeg",
    title: "Accommodations",
    body: "From boutique city hotels to coastal resorts and safari lodges, Kenya offers over 20,000 premium hotel beds ready for groups of every size and style.",
  },
  {
    image: "/meet_images/centro-internacional-de-convencoes-kenyatta-icone-modernista-da-arquitetura-africana-pos-colonial_6.jpg",
    title: "Maximize Your Budget",
    body: "World-class venues, competitive rates, and meeting planner incentives mean more impact for every shilling — without compromising on experience.",
  },
  {
    image: "/meet_images/tablespread_uptown_yardbird_restaurant_1-1441x960-794ec5c.jpeg",
    title: "Creative Culinary Influence",
    body: "Swahili coastal flavors, farm-to-table highlands cuisine, and international kitchens turn every coffee break and gala dinner into a destination moment.",
  },
  {
    image: "/meet_images/Entertainment.jpeg",
    title: "Unrivaled Entertainment & Safari",
    body: "Pair your agenda with live music, nightlife, and once-in-a-lifetime wildlife experiences — because the best meetings end with stories worth telling.",
  },
  {
    image: "/meet_images/Even more reasons.jpg",
    title: "Even More Reasons",
    body: "Heritage sites, shopping, sports, and spontaneous city energy — Kenya keeps delivering long after the final session wraps.",
  },
];

export default function MeetWhyKenya() {
  return (
    <section
      id="why-kenya"
      className="scroll-mt-24 bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {cards.map((card) => (
            <li key={card.title}>
              <article className="flex h-full flex-col">
                <div className="relative mb-3 aspect-[16/10] w-full overflow-hidden sm:mb-4">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:mb-2.5 sm:text-[15px]">
                  {card.title}
                </h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-[#00aee6] sm:mb-5 sm:text-[13px] sm:leading-5">
                  {card.body}
                </p>
                <Link
                  href="#why-kenya"
                  className="mt-auto inline-flex w-fit items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
                >
                  Why Meet in Kenya
                  <span aria-hidden>▶</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
