import Image from "next/image";
import Link from "next/link";

type Strip = {
  image: string;
  alt: string;
  title: string;
  body: string;
  ctas: { label: string; href?: string }[];
  imageSide: "left" | "right";
  divider?: boolean;
};

const strips: Strip[] = [
  {
    image: "/K37.jpg",
    alt: "Hot air balloon over the savannah",
    title: "Meeting Planner Incentives",
    body: "Incentives are available at Kenya hotels for new RFPs booking their meeting 2026 and beyond.",
    ctas: [{ label: "Explore the Offers" }],
    imageSide: "left",
  },
  {
    image: "/K38.jpg",
    alt: "Poolside at a Kenyan beach resort",
    title: "Plan Your Trip",
    body: "In Kenya, we do it bigger, bolder and with just the right amount of swagger. Why? Cause we can.",
    ctas: [{ label: "Shorten Your Bucket List" }],
    imageSide: "right",
    divider: true,
  },
  {
    image: "/K39.jpg",
    alt: "Hotel room overlooking the city",
    title: "Hotels",
    body: "From budget to boutique to luxurious, with more than 200,000 hotel rooms you'll have no trouble finding the perfect place to get pampered.",
    ctas: [{ label: "Find Your Home" }, { label: "Away From Home" }],
    imageSide: "left",
  },
  {
    image: "/K33.jpg",
    alt: "Nairobi skyline at dusk",
    title: "Nairobi CityPass®",
    body: "Spend less time planning and more time exploring by snagging the easiest way to see Nairobi's top attractions - the Nairobi CityPASS®.",
    ctas: [{ label: "Grab Your Cheat Code to the City" }],
    imageSide: "right",
  },
];

export default function PlanTripStrips() {
  return (
    <section className="w-full bg-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-3 sm:space-y-4">
        {strips.map((strip) => {
          const cardOnRight = strip.imageSide === "left";

          return (
            <div
              key={strip.title}
              className="relative aspect-[21/9] min-h-[240px] w-full overflow-hidden sm:min-h-[300px] lg:min-h-[340px]"
            >
              <Image
                src={strip.image}
                alt={strip.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1400px) 100vw, 1400px"
              />

              <div
                className={`absolute inset-y-0 flex w-[40%] max-w-[360px] flex-col bg-teal/80 px-6 pb-7 pt-10 text-white backdrop-blur-[2px] sm:w-[34%] sm:max-w-[380px] sm:px-8 sm:pb-8 sm:pt-12 lg:px-9 lg:pb-10 lg:pt-14 ${
                  cardOnRight ? "right-0" : "left-0"
                }`}
              >
                <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide sm:mb-4 sm:text-xl lg:text-2xl">
                  {strip.title}
                </h2>
                <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/95 sm:text-base">
                  {strip.body}
                </p>
                {strip.divider && (
                  <hr className="mb-6 border-0 border-t border-white/40" />
                )}
                <div className="mt-auto flex flex-col gap-2.5">
                  {strip.ctas.map((cta) => (
                    <Link
                      key={cta.label}
                      href={cta.href ?? "#"}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-80"
                    >
                      {cta.label}
                      <span aria-hidden>▶</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
