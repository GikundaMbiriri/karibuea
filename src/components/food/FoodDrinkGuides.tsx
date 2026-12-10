import Image from "next/image";
import Link from "next/link";

const guides = [
  {
    image: "/food_images/Komodo-Dallas-1-Credit-Ashley-Estave.avif",
    title: "Best Asian Fusion Restaurants",
    body: "Bold flavours and layered textures — Kenya's Asian fusion kitchens bring spice, fire, and fresh ideas to the table.",
  },
  {
    image: "/food_images/8265608279395076280.jpeg",
    title: "Top Seafood Restaurants in Kenya",
    body: "From the coast to the capital, add these seafood tables to your culinary bucket list.",
  },
  {
    image: "/food_images/FM-3.webp",
    title: "The Best New Restaurants in Kenya",
    body: "The Kenya food scene keeps evolving — here are the new arrivals worth booking now.",
  },
  {
    image: "/food_images/2G4A9354.jpeg",
    title: "Explore the Diverse Flavors of Kenya",
    body: "No matter what you're craving, you'll find it in Kenya!",
  },
  {
    image: "/food_images/saint-martin-sausage-food-2G4A9866.avif",
    title: "Dine at One of These 20 Swahili Staples for a Fantastic Meal",
    body: "Established culinary institutions that have stood the test of time — still serving the flavours people come back for.",
  },
];

export default function FoodDrinkGuides() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-4 flex justify-end sm:mb-5">
          <Link
            href="#"
            aria-label="See more food guides"
            className="text-2xl font-light leading-none text-ink/50 transition-opacity hover:opacity-70 sm:text-3xl"
          >
            ›
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 border-b border-[#00aee6]/40 pb-10 sm:grid-cols-2 sm:gap-5 sm:pb-12 lg:grid-cols-5 lg:gap-4 lg:pb-14">
          {guides.map((guide) => (
            <article key={guide.title} className="flex h-full flex-col">
              <div className="relative mb-3 aspect-square w-full shrink-0 overflow-hidden sm:mb-4">
                <Image
                  src={guide.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
              </div>
              <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:text-[15px]">
                {guide.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-muted sm:text-[13px]">
                {guide.body}
              </p>
              <Link
                href="#"
                className="mt-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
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
