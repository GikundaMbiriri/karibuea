import Image from "next/image";
import Link from "next/link";

const spots = [
  {
    image: "/things_to_do/1.jpg",
    title: "Pedal Tour Experience in Diani",
  },
  {
    image: "/things_to_do/2.jpg",
    title: "Tour the Home of the Big Five",
  },
  {
    image: "/things_to_do/3.jpg",
    title: "Nairobi's First Shopping Center",
  },
  {
    image: "/things_to_do/4.jpg",
    title: "10 Must-Try Meals at the Market",
  },
  {
    image: "/things_to_do/5.jpg",
    title: "Experience an Epic Tournament",
  },
  {
    image: "/things_to_do/6.jpg",
    title: "Downtown's Dining & Culture Hotspot",
  },
];

export default function ThingsToDoIntro() {
  return (
    <section className="bg-white px-8 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20 xl:px-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="pl-8 sm:pl-12 lg:pl-16 xl:pl-[8.5%]">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex items-center gap-1.5 text-xs text-[#00aee6] sm:text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-[#00aee6]/70">
                &gt;
              </li>
              <li aria-current="page">Things to do</li>
            </ol>
          </nav>

          <h2 className="mb-3 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-4 sm:text-4xl lg:text-[2.75rem]">
            Things to Do
          </h2>

          <p className="mb-5 max-w-[36rem] text-sm leading-relaxed text-[#00aee6] sm:mb-6 sm:text-base lg:max-w-[40rem] lg:text-[1.05rem] lg:leading-7">
            Welcome to Kenya! If you&apos;re looking for free activities with the
            kids, or a fun night out on the town, Kenya has so many things to do
            for your next adventure.
          </p>

          <Link
            href="#top-30"
            className="mb-14 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:mb-16 sm:text-sm lg:mb-20"
          >
            Top 30 Things to Do in Kenya
            <span aria-hidden>▶</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3 sm:gap-x-3 lg:grid-cols-6 lg:gap-x-3.5 lg:gap-y-0">
          {spots.map((item) => (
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
              <p className="mb-2.5 text-[13px] italic leading-snug text-ink sm:text-sm">
                Sponsored by Magical Kenya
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
