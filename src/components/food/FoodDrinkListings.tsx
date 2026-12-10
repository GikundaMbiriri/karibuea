import Link from "next/link";

export default function FoodDrinkListings() {
  return (
    <section className="bg-[#e2641a] px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl lg:text-3xl">
          Food & Drink Listings
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white sm:mt-5 sm:text-base lg:leading-8">
          See below for our listings of Kenya dining, and zero in on your
          favorites by selecting the cuisines that speak to you the most or the
          destinations you can&apos;t wait to explore. And check out our many
          insider guides to eating in Kenya. Interested in ambiance rather than
          cuisine style? Check out our guide to the{" "}
          <Link
            href="#"
            className="underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            Best Rooftop and Beach Restaurants in Kenya
          </Link>
          . Looking for fine dining for a special occasion? We thought of that
          too! See our picks for{" "}
          <Link
            href="#"
            className="underline underline-offset-2 transition-opacity hover:opacity-80"
          >
            Restaurants for Special Occasion Dining in Kenya
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
