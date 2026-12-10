import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    image: "/explore_images/Canon-bridge-2-scaled.avif",
    title: "Kenya Film Authority",
    body: "Kenya's official resource for film, television, photography, music, and more.",
    cta: "Learn More",
    href: "#film-authority",
  },
  {
    image: "/explore_images/Karibu cover reader.jpg",
    title: "Official Visitors Guide",
    body: "With so much to see, do and experience, it can be intimidating to decide where to begin. Luckily for you, we're here to help!",
    cta: "Get the Guide",
    href: "#visitors-guide",
  },
];

export default function ExploreFilmAndGuide() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Full-bleed purple; images overlap white above (~25–30%) */}
      <div className="relative mt-10 bg-[#9C2A95] pb-12 pt-0 sm:mt-12 sm:pb-14 lg:mt-14 lg:pb-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:gap-6 sm:px-10 lg:gap-8 lg:px-16">
          {cards.map((card) => (
            <article key={card.title} className="flex h-full flex-col">
              <div className="relative -mt-10 mb-5 aspect-[16/10] w-full shrink-0 overflow-hidden sm:-mt-12 sm:mb-6 lg:-mt-14 lg:mb-7">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-0.5">
                <h2 className="mb-3 text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:mb-4 sm:text-lg lg:text-xl">
                  {card.title}
                </h2>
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
