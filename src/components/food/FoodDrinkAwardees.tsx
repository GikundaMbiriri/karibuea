import Image from "next/image";
import Link from "next/link";

const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

export default function FoodDrinkAwardees() {
  return (
    <section className="bg-white py-8 lg:py-12">
      <div className="relative overflow-visible py-8 sm:py-10 lg:py-12">
        <div className="relative min-h-[210px] overflow-visible bg-[#a01e3a] sm:min-h-[240px] lg:min-h-[260px]">
          <div className="px-6 sm:px-10 lg:px-16">
          <div className="relative mx-auto grid min-h-[inherit] max-w-[1200px] grid-cols-12 items-center">
            <div className="relative z-10 col-span-5 flex items-center justify-start self-center sm:col-span-4 lg:col-span-4">
              <div
                className="relative -my-8 aspect-[5/4] w-[92%] max-w-[420px] sm:-my-10 sm:w-[95%] lg:-my-12"
                style={{ clipPath: chevronClip }}
              >
                <Image
                  src="/food_images/Emily-Loving_Lucia.avif"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 40vw, 28vw"
                />
              </div>
            </div>

            <div className="relative col-span-7 flex min-w-0 flex-col justify-center py-8 pl-4 pr-0 sm:col-span-8 sm:pl-8 lg:pl-10">
              <h2 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                Celebrate Kenya&apos;s Culinary Awardees
              </h2>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                The MICHELIN Guide, renowned worldwide for its rigorous and
                highly coveted ratings, is a hallmark of culinary excellence.
              </p>
              <Link
                href="#"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Fine Dining Guide Kenya
                <span aria-hidden>▶</span>
              </Link>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
