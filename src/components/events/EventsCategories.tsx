import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: "weekend-picks",
    image: "/events_images/House-of-Blues-House-of-Blues.jpeg",
    title: "Weekend Picks",
    body: "Upgrade your whole dang weekend with this week's best concerts, nightlife, exhibits and more.",
    href: "#upcoming",
  },
  {
    id: "annual-events",
    image:
      "/events_images/blankets-wine-festival-celebrates-16-years-with-uk-debut-default.jpeg",
    title: "Annual Events",
    body: "Whether you're an art enthusiast, sports fanatic, foodie or someone simply looking to have a good time on your Kenya getaway, your entire year is covered with these exciting annual events.",
    href: "#upcoming",
  },
];

export default function EventsCategories() {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-16">
      <div className="relative mx-auto max-w-[1200px] px-8 sm:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 items-stretch gap-10 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          {categories.map((cat) => (
            <article
              key={cat.id}
              id={cat.id}
              className="flex h-full scroll-mt-28 flex-col"
            >
              <div className="relative mb-5 aspect-[16/10] w-full shrink-0 overflow-hidden sm:mb-6">
                <Image
                  src={cat.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 sm:px-8 lg:px-10">
                <h2 className="mb-3 text-lg font-extrabold uppercase tracking-wide text-sky sm:mb-4 sm:text-xl lg:text-2xl">
                  {cat.title}
                </h2>
                <p className="mb-8 text-sm leading-relaxed text-sky sm:mb-10 sm:text-[15px] lg:mb-12 lg:text-base lg:leading-7">
                  {cat.body}
                </p>
                <Link
                  href={cat.href}
                  className="mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky transition-opacity hover:opacity-70 sm:text-sm"
                >
                  Read More
                  <span aria-hidden className="text-[10px]">
                    ▶
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end sm:mt-10 lg:mt-12">
          <Link
            href="#upcoming"
            aria-label="See more event categories"
            className="text-4xl font-light leading-none text-sky transition-opacity hover:opacity-70 sm:text-5xl"
          >
            ›
          </Link>
        </div>
      </div>
    </section>
  );
}
