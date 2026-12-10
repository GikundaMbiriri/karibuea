import Image from "next/image";
import Link from "next/link";

const essentials = [
  {
    image: "/plan_images/service_passenger.jpg",
    title: "Transportation",
    body: "Kenya is served by four international airports with daily direct flights from major hubs worldwide. A robust domestic aviation network connects Nairobi to coastal and lakeside destinations, while the Standard Gauge Railway and Matatu routes make getting around easy.",
    href: "#transportation",
  },
  {
    image: "/plan_images/istockphoto-1140829787-612x612.jpg",
    title: "Weather & Average Temperatures",
    body: "Enjoy year-round tropical sunshine tempered by highland breezes in Nairobi and the humid warmth of the coast and lakeside. Pack light layers for cooler evenings upcountry, and swimwear for beach days along the Indian Ocean.",
    href: "#weather",
  },
  {
    image: "/plan_images/Cidercade-People-playing-Skeeball.jpg",
    title: "Nightlife",
    body: "Follow the spontaneous energy of the Kenyan night — from high-octane clubs and rooftop lounges in Nairobi to beach bars on the coast. Wherever the evening takes you, the rhythm keeps going.",
    href: "/nightlife",
  },
  {
    image: "/plan_images/istockphoto-544663036-612x612.jpg",
    title: "Sports and Recreation",
    body: "Kenya is a powerhouse of world-class athletes. With CAF Africa Cup of Nations (AFCON) 2027 on the horizon and major stadium upgrades underway, sports and recreation are part of the national heartbeat.",
    href: "/sports",
  },
  {
    image: "/plan_images/Omni-Dallas-Hotel-Patio-Event-State-Fair-DSC_5373.jpg",
    title: "Events",
    body: "Fill your calendar with cultural festivals, fashion weeks in Nairobi, beach parties, boat regattas, and coastal food expos. There's always something happening across the country.",
    href: "/events",
  },
  {
    image: "/plan_images/istockphoto-2148096982-612x612.jpg",
    title: "Travel Accessibility and Inclusion",
    body: "Karibu — you're welcome here. We're working to make travel spaces open and accommodating for visitors of all abilities, from accessible premium resorts to inclusive experiences across Kenya.",
    href: "#visitor-services",
  },
];

export default function PlanEssentials() {
  return (
    <section
      id="planning-essentials"
      className="scroll-mt-24 bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-2xl lg:mb-12 lg:text-3xl">
          Planning Essentials
        </h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {essentials.map((item) => (
            <article key={item.title} className="flex flex-col">
              <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden sm:mb-5">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-2.5 sm:text-base">
                {item.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-[#00aee6] sm:mb-5 sm:text-[15px] sm:leading-6">
                {item.body}
              </p>
              <Link
                href={item.href}
                className="inline-flex w-fit items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
              >
                Read More
                <span aria-hidden>▶</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
