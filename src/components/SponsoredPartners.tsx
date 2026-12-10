import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    image: "/K15.jpg",
    sponsor: "Sponsored by Glorio",
    title: "Thai Chi by Sarova The Stanley",
  },
  {
    image: "/K16.jpg",
    sponsor: "Sponsored by The Jockey Club",
    title: "The Jockey Club of Kenya, Ngong",
  },
  {
    image: "/K17.jpg",
    sponsor: "Sponsored by Sarova",
    title: "Stay & Play Nairobi",
  },
  {
    image: "/K18.jpg",
    sponsor: "Sponsored by Kenya Wildlife Service",
    title: "Wild Encounters, Closer Than Ever",
  },
  {
    image: "/K19.jpg",
    sponsor: "Sponsored by Kilifi County",
    title: "The Kenyan Riviera Reimagined",
  },
  {
    image: "/K20.jpg",
    sponsor: "Sponsored by Magical Kenya",
    title: "Coastal Escapes Await",
  },
];

export default function SponsoredPartners() {
  return (
    <section className="bg-white px-12 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14 xl:px-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-0">
        {partners.map((item) => (
          <Link
            key={item.title}
            href="#"
            className="group flex flex-col items-center text-center"
          >
            <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden sm:mb-3.5">
              <Image
                src={item.image}
                alt=""
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
            </div>
            <p
              className="mb-2 text-sm italic text-ink sm:text-[15px]"
            >
              {item.sponsor}
            </p>
            <h3 className="text-[11px] font-extrabold uppercase leading-snug tracking-wide text-ink sm:text-xs">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
