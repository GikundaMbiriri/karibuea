import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#planning-essentials", label: "Planning Essentials" },
  { href: "#first-time-guides", label: "First Time Guides" },
  { href: "#kenya-faq", label: "Kenya FAQ" },
];

const spots = [
  {
    image: "/plan_images/Cafe-Pacific-Bar-highland-park-vilage-bar.jpeg",
    title: "The Night Comes Alive Downtown",
  },
  {
    image: "/plan_images/Omni-Dallas-Hotel-Patio-Event-State-Fair-DSC_5373.jpg",
    title: "Country Bar for Late-Night Dancing",
  },
  {
    image: "/plan_images/MKTE-25-Speed-Networking-3-scaled.jpg",
    title: "A Fun-Filled Evening for Everyone",
  },
  {
    image: "/plan_images/Cidercade-People-playing-Skeeball.jpg",
    title: "An Experience Built for Friends",
  },
];

export default function PlanIntro() {
  return (
    <>
      <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="pl-4 sm:pl-8 lg:pl-12 xl:pl-[8%]">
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
                <li aria-current="page">Plan Your Trip</li>
              </ol>
            </nav>

            <h2 className="mb-4 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-5 sm:text-4xl lg:text-[2.75rem]">
              Plan Your Trip
            </h2>

            <div className="mb-10 max-w-[40rem] space-y-4 text-sm leading-relaxed text-[#00aee6] sm:mb-12 sm:text-base lg:mb-14 lg:max-w-[44rem] lg:leading-7">
              <p>
                In Kenya, we do it bigger, bolder, and with a warmth and swagger
                you won&apos;t find anywhere else. Why? &apos;Cause we can.
              </p>
              <p>
                From timeless classics like Nairobi National Park and Fort Jesus
                on the Kenya Coast, to vibrant new experiences in the buzzing
                food scenes of Kilimani or the artistic energy of Dunga. Throughout
                the country, you&apos;ll find plenty of ways to fill your itinerary
                with unforgettable cultural performances, world-class dining, and
                epic adventures.
              </p>
            </div>

            <ul className="mb-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:mb-14 sm:gap-x-12 lg:mb-16">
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
                <p className="mb-2.5 font-display text-[13px] italic leading-snug text-ink sm:text-sm">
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

      <section className="bg-[#f3f4f4] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="pl-4 sm:pl-8 lg:pl-12 xl:pl-[8%]">
            <div className="max-w-[40rem] space-y-5 text-sm leading-relaxed text-[#00aee6] sm:text-base lg:max-w-[44rem] lg:space-y-6 lg:text-[1.05rem] lg:leading-7">
              <p>
                <strong className="font-extrabold">Start planning now!</strong>{" "}
                Find out how to get anywhere across the country, enjoying
                Nairobi&apos;s modern Standard Gauge Railway (SGR) network, the
                convenient Matatu culture, and flexible coastal ferry transfers,
                among other things.
              </p>
              <p>
                Check our seasonal calendar of events for fun activities
                happening during your stay. And always take a look at our Kenya
                Travel Blog for the latest on hidden gems to explore, the best
                new beachside or lakeside restaurants to check out, and all the
                vibrant festivals happening every season!
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
