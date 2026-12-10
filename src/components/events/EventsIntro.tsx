import Image from "next/image";
import Link from "next/link";

const events = [
  {
    image:
      "/events_images/Dallas-Farmers-Market-Children-Painting-PhotoCredit_DallasFarmersMarket6.avif",
    sponsor: "Sponsored by Sarova",
    title: "Thai Chi by Sarova The Stanley",
  },
  {
    image: "/events_images/House-of-Blues-House-of-Blues.jpeg",
    sponsor: "Sponsored by The Jockey Club",
    title: "The Jockey Club of Kenya, Ngong",
  },
  {
    image: "/events_images/Champions-Restaurant-Week.avif",
    sponsor: "Sponsored by Chivas",
    title: "The Deck, Hemingways Eden",
  },
  {
    image:
      "/events_images/24079-Jon_Batiste_3_-_photo_by_Jay_Simon-1-1200x800-5b2df79.avif",
    sponsor: "Sponsored by Chivas",
    title: "Unwind at the Horizon Rooftop",
  },
  {
    image: "/events_images/Spark-landscape.avif",
    sponsor: "Sponsored by Knight Frank",
    title: "The Kenyan Riviera Reimagined",
  },
  {
    image:
      "/events_images/blankets-wine-festival-celebrates-16-years-with-uk-debut-default.jpeg",
    sponsor: "Sponsored by Blankets and Wine",
    title: "Blankets and Wine Unveils Stellar Artist Lineup",
  },
];

export default function EventsIntro() {
  return (
    <section className="bg-white px-8 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20 xl:px-28">
      <div className="mx-auto max-w-[1200px]">
        {/* Text sits one column inset from the image grid */}
        <div className="pl-8 sm:pl-12 lg:pl-16 xl:pl-[8.5%]">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex items-center gap-1.5 text-xs text-sky sm:text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-sky/70">
                &gt;
              </li>
              <li aria-current="page">Events</li>
            </ol>
          </nav>

          <h2 className="mb-3 text-3xl font-extrabold uppercase tracking-wide text-teal sm:mb-4 sm:text-4xl lg:text-[2.75rem]">
            Events
          </h2>

          <p className="mb-14 max-w-[36rem] text-sm leading-relaxed text-sky sm:mb-16 sm:text-base lg:mb-20 lg:max-w-[40rem] lg:text-[1.05rem] lg:leading-7">
            Thanks to our partners across the country, our calendar includes
            everything happening in town now and in the coming months!
          </p>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-x-2 gap-y-10 sm:mb-20 sm:grid-cols-3 sm:gap-x-3 lg:mb-24 lg:grid-cols-6 lg:gap-x-3.5 lg:gap-y-0">
          {events.map((item) => (
            <Link
              key={item.title}
              href="#"
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-2 aspect-[4/3] w-full overflow-hidden sm:mb-2.5">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
              <p
                className="mb-2.5 text-[13px] italic leading-snug text-ink sm:text-sm"
              >
                {item.sponsor}
              </p>
              <h3 className="text-[10px] font-extrabold uppercase leading-snug tracking-wide text-ink sm:text-[11px]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>

        <div className="pl-8 sm:pl-12 lg:pl-16 xl:pl-[8.5%]">
          <p className="max-w-[36rem] text-sm leading-relaxed text-sky sm:text-base lg:max-w-[40rem] lg:text-[1.05rem] lg:leading-7">
            See below for this week&apos;s highlights, and check the categorized
            view of all the events to sort by date and subject to zero in on what
            interests you the most. And always check our Kenya Now blog for special
            gems.
          </p>
        </div>
      </div>
    </section>
  );
}
