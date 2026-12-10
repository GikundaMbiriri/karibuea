import Image from "next/image";
import Link from "next/link";

export default function PlanHotels() {
  return (
    <section
      id="where-to-stay"
      className="scroll-mt-24 bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14"
    >
      <div className="relative mx-auto max-w-[1200px] overflow-hidden">
        <div className="relative aspect-[5/4] min-h-[300px] w-full sm:aspect-[5/2] sm:min-h-[280px] lg:aspect-[10/3] lg:min-h-[300px]">
          <Image
            src="/K39.jpg"
            alt=""
            fill
            className="object-cover object-[center_40%]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Semi-transparent cyan — bed/window show through */}
          <div className="absolute inset-x-0 bottom-0 flex min-h-[55%] flex-col justify-center bg-[#00aee6]/78 px-6 py-7 backdrop-blur-[1px] sm:inset-y-0 sm:left-auto sm:right-0 sm:min-h-0 sm:w-[42%] sm:max-w-[400px] sm:px-8 sm:py-8 lg:w-[38%] lg:max-w-[420px] lg:px-10 lg:py-10">
            <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-xl lg:text-2xl">
              Hotels
            </h2>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-white sm:mb-8 sm:text-[15px] lg:leading-7">
              From budget to boutique to luxurious, with more than 250,000 hotel
              rooms you&apos;ll have no trouble finding the perfect place to get
              pampered.
            </p>
            <Link
              href="#hotel-offers"
              className="inline-flex w-fit items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs"
            >
              Learn More
              <span aria-hidden>▶</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
