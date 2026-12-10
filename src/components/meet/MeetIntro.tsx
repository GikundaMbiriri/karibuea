import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#incentives", label: "Incentives" },
  { href: "#submit-rfp", label: "Submit RFP" },
  { href: "#why-kenya", label: "Why Kenya?" },
  { href: "#venues", label: "Venues & Vendors" },
  { href: "#convention-center", label: "Convention Center" },
  { href: "#planner-toolkit", label: "Planner Toolkit" },
];

const spots = [
  {
    image: "/meet_images/tablespread_uptown_yardbird_restaurant_1-1441x960-794ec5c.jpeg",
    sponsor: "Sponsored by Gloco",
    title: "Thai Chi by Sarova The Stanley",
  },
  {
    image: "/meet_images/9467522722859886964.jpeg",
    sponsor: "Sponsored by The Jockey Club",
    title: "The Jockey Club of Kenya, Ngong",
  },
  {
    image: "/meet_images/4623816898082841958.jpeg",
    sponsor: "Sponsored by Gloco",
    title: "The Deck, Hemingways Eden",
  },
  {
    image: "/meet_images/3137857072727942014.png",
    sponsor: "Sponsored by Gloco",
    title: "Unwind at the Horizon Rooftop",
  },
  {
    image: "/meet_images/ATT-Discovery-District-Exterior.avif",
    sponsor: "Sponsored by Kilifi County",
    title: "The Kenyan Riviera Reimagined",
  },
  {
    image: "/meet_images/the-adolphus-hotel-downtown-1T8A9406.jpeg",
    sponsor: "Sponsored by Blankets & Wine",
    title: "Blankets and Wine Unveils Stellar Artist Lineup",
  },
];

export default function MeetIntro() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="pl-4 sm:pl-8 lg:pl-12 xl:pl-[8%]">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-normal text-[#00aee6] sm:text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-[#00aee6]/70">
                &gt;
              </li>
              <li aria-current="page" className="font-normal">
                Meetings &amp; Events
              </li>
            </ol>
          </nav>

          <h2 className="mb-5 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-6 sm:text-2xl lg:text-[1.75rem]">
            Meetings &amp; Events: Kenya Can!
          </h2>

          <div className="mb-6 max-w-[42rem] space-y-5 text-sm font-normal leading-relaxed text-[#00aee6] sm:mb-8 sm:text-base sm:leading-7 lg:max-w-[46rem] lg:leading-8">
            <p>
              Who can provide great global air connections, venues with ample
              meeting space for conventions and conferences, and hotel capacity
              for any size event? Kenya can! Who can give you more bang for your
              meeting buck? Who can offer over 20,000 premium hotel beds? Who can
              connect you directly to over 60 global destinations daily?
            </p>
            <p>
              Who can provide an iconic, multi-million dollar revamped convention
              center experience? Who can offer breathtaking wildlife safaris and
              pristine beaches just a short flight from your boardroom? Who can
              give you the biggest international summits, brightest innovation
              stars, most iconic heritage venues, and world-class sports in one
              destination?
            </p>
            <p>
              The answer is simple.{" "}
              <span className="font-bold">Kenya can!</span>
            </p>
          </div>

          <Link
            href="/hotel-offers"
            className="mb-12 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-[#006d91] transition-opacity hover:opacity-70 sm:mb-14 sm:text-xs lg:mb-16"
          >
            Explore Hotel Incentive Offers
            <span aria-hidden>▶</span>
          </Link>

          <ul className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mb-14 sm:gap-x-10 lg:mb-16 lg:gap-x-12">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[11px] font-bold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
                >
                  [{link.label}]
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-6 lg:gap-x-3.5 lg:gap-y-0">
          {spots.map((item) => (
            <Link
              key={item.title}
              href="#"
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden sm:mb-3">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
              <p className="mb-2.5 font-display text-[13px] italic leading-snug text-ink sm:text-sm">
                {item.sponsor}
              </p>
              <h3 className="text-[10px] font-extrabold uppercase leading-snug tracking-wide text-ink underline underline-offset-2 sm:text-[11px]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
