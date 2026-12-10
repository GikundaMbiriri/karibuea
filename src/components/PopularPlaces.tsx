import Image from "next/image";
import Link from "next/link";

const events = [
  {
    image: "/K21.jpg",
    title: "Annual Events",
    cta: "Save the Date",
  },
  {
    image: "/K22.jpg",
    title: "Free Events",
    cta: "Save the Date",
  },
];

export default function PopularPlaces() {
  return (
    <section id="destinations" className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Magenta band; images overlap up into the white area */}
      <div className="relative mt-10 bg-magenta pb-12 pt-0 sm:mt-12 sm:pb-14 lg:mt-14 lg:pb-16">
        <div className="mx-auto flex max-w-[1400px] flex-col items-stretch justify-center gap-8 px-8 sm:flex-row sm:gap-10 sm:px-12 lg:gap-16 lg:px-20 xl:px-28">
          {events.map((event) => (
            <article
              key={event.title}
              className="mx-auto w-full max-w-[480px] flex-1 sm:mx-0"
            >
              <div className="relative -mt-10 mb-5 aspect-[16/10] overflow-hidden sm:-mt-12 sm:mb-6 lg:-mt-14">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 40vw"
                />
              </div>
              <h2 className="mb-2 text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                {event.title}
              </h2>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
              >
                {event.cta}
                <span aria-hidden>▶</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
