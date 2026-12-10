import Image from "next/image";
import Link from "next/link";

const leftFeature = {
  image: "/meet_images/ATT-Discovery-District-Exterior.avif",
  sponsor: "Sponsored by PrideInn Azure Hotel",
  title: "Tech-Ready Spaces, Vibrant Atmosphere",
  body: "Events at PrideInn Azure are all about getting teams together to innovate and connect. Indulge in craft cocktails by our sparkling pool while exploring our beautifully designed Westlands venue. Perfect for tech meetups, workshops, and groups of 10 to 400 guests.",
  cta: "Book Your Event",
};

const rightFeatures = [
  {
    image: "/meet_images/Dallas-Skyline_rgb_l-1440x960-794ec5c.jpeg",
    sponsor: "Sponsored by The Kenyatta International Convention Centre (KICC)",
    title: "Make the Heart of Nairobi Your Venue",
    cta: "Make Your Reservation",
    overlay: "cyan" as const,
  },
  {
    image: "/meet_images/tablespread_uptown_yardbird_restaurant_1-1441x960-794ec5c.jpeg",
    sponsor: "Sponsored by Masai Mara Safari",
    title: "Legendary Gardens, Epic Corporate Retreats",
    cta: "Start Planning",
    overlay: "dark" as const,
  },
];

export default function MeetVenues() {
  return (
    <section
      id="featured-venues"
      className="scroll-mt-24 bg-white py-10 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12 lg:gap-3">
          <article className="relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:col-span-7 lg:min-h-[560px]">
            <Image
              src={leftFeature.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-black/45" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-14">
              <p className="mb-3 font-display text-[12px] italic leading-snug text-white sm:mb-4 sm:text-sm">
                {leftFeature.sponsor}
              </p>
              <h3 className="mb-4 max-w-md text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-5 sm:text-2xl lg:text-[1.75rem] lg:leading-snug">
                {leftFeature.title}
              </h3>
              <p className="mb-5 max-w-lg text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm sm:leading-6">
                {leftFeature.body}
              </p>
              <Link
                href="#"
                className="text-[11px] font-extrabold uppercase tracking-wide text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:text-xs"
              >
                {leftFeature.cta}
              </Link>
            </div>
          </article>

          <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-5">
            {rightFeatures.map((item) => (
              <article
                key={item.title}
                className="relative min-h-[200px] flex-1 overflow-hidden sm:min-h-[230px] lg:min-h-0"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className={`absolute inset-0 ${
                    item.overlay === "cyan" ? "bg-[#00aee6]/55" : "bg-black/45"
                  }`}
                  aria-hidden
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-8">
                  <p className="mb-2.5 font-display text-[11px] italic leading-snug text-white sm:mb-3 sm:text-xs">
                    {item.sponsor}
                  </p>
                  <h3 className="mb-3 max-w-xs text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:mb-4 sm:text-lg lg:text-xl">
                    {item.title}
                  </h3>
                  <Link
                    href="#"
                    className="text-[11px] font-extrabold uppercase tracking-wide text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:text-xs"
                  >
                    {item.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
