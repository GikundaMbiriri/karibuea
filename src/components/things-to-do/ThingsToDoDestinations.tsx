import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    image: "/things_to_do/22.jpg",
    label: "Kenya World",
    title: "Kenya 10 Best Top Destinations",
    cta: "Top 10 Kenya Destinations",
    span: "lg:col-span-7",
  },
  {
    image: "/things_to_do/23.jpg",
    label: "The Leading Destinations",
    title: "Explore Kenya's Destinations",
    cta: "Explore",
    span: "lg:col-span-5",
  },
];

export default function ThingsToDoDestinations() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-6 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-8 sm:text-2xl lg:text-3xl">
          Readers&apos; Choice Best Destinations
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:gap-6 lg:grid-cols-12 lg:gap-6">
          {destinations.map((item) => (
            <article key={item.title} className={`flex flex-col ${item.span}`}>
              <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden sm:mb-5">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <p className="mb-2 text-sm italic text-[#00aee6] sm:text-[15px]">
                {item.label}
              </p>
              <h3 className="mb-3 text-lg font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:text-xl lg:text-2xl">
                {item.title}
              </h3>
              <Link
                href="#"
                className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-sm"
              >
                {item.cta}
                <span aria-hidden>▸</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
