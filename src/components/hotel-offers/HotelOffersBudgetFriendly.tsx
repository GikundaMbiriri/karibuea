import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Highland-Park-Village-Night.avif",
    date: "Jun 12 2026",
    title: "Free Things to Do in Kenya",
    body: "Traverse across Kenya without spending a dollar.",
  },
  {
    image: "/explore_images/downtown_klyde_warren_park_drone_2022-1.avif",
    date: "Jun 12 2026",
    title: "Kenya on a Budget",
    body: "Kenya may have a reputation for glitz and glamour, but there's plenty to experience without breaking the bank.",
  },
  {
    image: "/food_images/Beach Photo.jpg",
    date: "Jun 12 2026",
    title: "Couples Weekend in Kenya",
    body: "Kenya is the perfect getaway to spend some time with your better half. Explore all that Kenya has to offer — from the food scene...",
  },
] as const;

export default function HotelOffersBudgetFriendly() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-2xl lg:mb-12 lg:text-3xl">
          More Budget-Friendly
        </h2>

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
                <p className="mb-1.5 text-[11px] font-medium text-ink/45 sm:mb-2 sm:text-xs">
                  {card.date}
                </p>
                <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:mb-2.5 sm:text-[15px]">
                  {card.title}
                </h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-ink/70 sm:mb-5 sm:text-[13px] sm:leading-5">
                  {card.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto inline-flex w-fit items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#006d91] transition-opacity hover:opacity-70 sm:text-xs"
                >
                  Book Now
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
