import Image from "next/image";
import Link from "next/link";

export default function FoodDrinkSipVote() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 overflow-hidden sm:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="relative min-h-[280px] sm:min-h-[340px] lg:min-h-[400px]">
            <Image
              src="/food_images/CafeHerrera_Downtown_Margarita_2025.avif"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 65vw"
            />
          </div>

          <div className="flex flex-col justify-center bg-[#2b9b9a] px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <h3 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl lg:text-[1.85rem]">
              Sip. Vote. Win.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white sm:text-[15px] lg:leading-7">
              The Mara Dawa is a self-guided tour of the best bars and clubs in
              Kenya. Download the free pass below to start the tour and collect
              points to claim prizes as you sip your way around.
            </p>
            <Link
              href="#"
              className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
            >
              Learn More
              <span aria-hidden>▸</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
