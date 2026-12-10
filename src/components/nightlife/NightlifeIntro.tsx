import Image from "next/image";
import Link from "next/link";

const spots = [
  {
    image: "/night_life/813039625698526037.png",
    title: "The Night Comes Alive Downtown",
  },
  {
    image: "/night_life/s_BowlGames-Bar-Area-.jpeg",
    title: "Country Bar for Late-Night Dancing",
  },
  {
    image: "/night_life/868245117589385791.jpeg",
    title: "A Fun-Filled Evening for Everyone",
  },
  {
    image: "/night_life/2G4A7099.jpeg",
    title: "An Experience Built for Friends",
  },
];

export default function NightlifeIntro() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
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
            <li aria-current="page">Nightlife</li>
          </ol>
        </nav>

        <h2 className="mb-3 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-4 sm:text-4xl lg:text-[2.75rem]">
          Nightlife
        </h2>

        <p className="mb-12 max-w-[40rem] text-sm leading-relaxed text-[#00aee6] sm:mb-14 sm:text-base lg:mb-16 lg:max-w-[44rem] lg:text-[1.05rem] lg:leading-7">
          Where will the night take us? Nah, where will we take the night?
          Wherever the night takes you, Kenya will put some spontaneous in your
          step.
        </p>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0">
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
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="mb-2.5 text-[13px] italic leading-snug text-ink sm:text-sm">
                Sponsored by Gloco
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
