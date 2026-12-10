import Image from "next/image";
import Link from "next/link";

export default function PlanMaraDawa() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden">
        <div className="relative aspect-[5/4] min-h-[320px] w-full sm:aspect-[5/2] sm:min-h-[280px] lg:aspect-[10/3] lg:min-h-[300px]">
          {/* Full-bleed photo — also visible under the teal panel */}
          <Image
            src="/food_images/CafeHerrera_Downtown_Margarita_2025.avif"
            alt=""
            fill
            className="object-cover object-[70%_center]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Semi-transparent teal so foliage/drink show through */}
          <div className="absolute inset-x-0 bottom-0 flex min-h-[55%] flex-col justify-center bg-[#2b9b9a]/78 px-6 py-7 backdrop-blur-[1px] sm:inset-y-0 sm:right-auto sm:min-h-0 sm:w-[42%] sm:max-w-[420px] sm:px-8 sm:py-8 lg:w-[38%] lg:max-w-[440px] lg:px-10 lg:py-10">
            <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-xl lg:text-2xl">
              Introducing the Mara Dawa
            </h2>
            <p className="mb-5 max-w-md text-sm leading-relaxed text-white sm:mb-6 sm:text-[15px] lg:leading-7">
              There&apos;s no better way to find the ultimate combination of
              tequila, lime and salt than Kenya&apos;s Mara Dawa—a self-guided
              tour of some of our best restaurants and cocktail bars.
            </p>
            <Link
              href="/food-drink"
              className="inline-flex w-fit items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs"
            >
              Start Your Mara Dawa Journey
              <span aria-hidden>▶</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
