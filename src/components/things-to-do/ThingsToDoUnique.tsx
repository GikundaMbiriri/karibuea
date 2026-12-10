import Image from "next/image";
import Link from "next/link";

const spots = [
  {
    image: "/things_to_do/0.jpg",
    title: "Contemporary African Art / Nairobi National Aquarium",
    body: "If you're heading to the Nairobi National Aquarium, you're in the right place. Keep reading for details about your upcoming visit and...",
  },
  {
    image: "/things_to_do/1.jpg",
    title: "KICC (Kenyatta International Convention Centre)",
    body: "When you think of the iconic landmarks that make our beautiful cityscape, there's only one that stands out as the de facto...",
  },
  {
    image: "/things_to_do/2.jpg",
    title: "Nairobi National Museum",
    body: "The first premier arts and heritage organization in the capital, the Nairobi National Museum is distinguished by its innovative exhibitions and global...",
  },
  {
    image: "/things_to_do/3.jpg",
    title: "Perrot National Monument & Snake Park",
    body: "Known for its stunning natural features and eco-friendly conservation designs, the Snake Park and Botanical Gardens is a...",
  },
  {
    image: "/things_to_do/4.jpg",
    title: "Contemporary Art Centre",
    body: "Free and open to the public, the Nairobi Contemporary Art Centre celebrates the diverse arts...",
  },
];

export default function ThingsToDoUnique() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
            Unique to Kenya
          </h2>
          <Link
            href="#"
            aria-label="See more unique spots"
            className="text-2xl font-light leading-none text-[#00aee6] transition-opacity hover:opacity-70 sm:text-3xl"
          >
            ›
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-4">
          {spots.map((spot) => (
            <article key={spot.title} className="flex h-full flex-col">
              <div className="relative mb-3 aspect-square w-full shrink-0 overflow-hidden sm:mb-4">
                <Image
                  src={spot.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:text-[15px]">
                {spot.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-[#00aee6]/90 sm:text-[13px]">
                {spot.body}
              </p>
              <Link
                href="#"
                className="mt-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
              >
                Read More
                <span aria-hidden>▸</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
