import Link from "next/link";

export default function FoodDrinkBlurb() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-0 xl:gap-x-24">
        <p className="text-sm leading-relaxed text-[#00aee6] sm:text-base lg:text-[1.05rem] lg:leading-8">
          How about legendary Nyama Choma expo during your stay in Kenya? The
          spots in our list of{" "}
          <Link
            href="#"
            className="underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            authentic Nyama Choma spots
          </Link>{" "}
          in Kenya will offer a mouth-watering delight for your taste buds. But
          don&apos;t be afraid to check outside of that box, because great food
          is everywhere in Kenya.
        </p>
        <p className="text-sm leading-relaxed text-[#00aee6] sm:text-base lg:text-[1.05rem] lg:leading-8">
          If meat is on your mind, try our favorite places for steak or barbecue
          here:{" "}
          <Link
            href="#"
            className="underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            8 Spots to Get Swahili Cuisine
          </Link>
          . And you might put these legendary Kenyan restaurants on your list to
          consider. And finally, if you simply want to eat where the locals eat,
          take a peek at our guide to{" "}
          <Link
            href="#"
            className="underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            Local Eats
          </Link>
          , for some hidden gems that locals will hate us for telling you about.
        </p>
      </div>
    </section>
  );
}
