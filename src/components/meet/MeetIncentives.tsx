import Image from "next/image";
import Link from "next/link";

export default function MeetIncentives() {
  return (
    <section
      id="incentives"
      className="scroll-mt-24 bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14"
    >
      <div className="relative mx-auto max-w-[1200px] overflow-hidden">
        <div className="relative aspect-[5/4] min-h-[280px] w-full sm:aspect-[5/2] sm:min-h-[260px] lg:aspect-[21/9] lg:min-h-[300px]">
          <Image
            src="/meet_images/A_giraffe_with_a_beautiful_background_of_Nairobi_City_Skyline.jpg"
            alt=""
            fill
            className="object-cover object-[center_40%]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Translucent cyan panel on top of the image */}
          <div className="absolute inset-x-0 bottom-0 flex min-h-[58%] flex-col justify-center bg-[#00aee6]/80 px-6 py-7 sm:inset-y-0 sm:left-0 sm:right-auto sm:min-h-0 sm:w-[42%] sm:max-w-[420px] sm:px-8 sm:py-8 lg:w-[38%] lg:max-w-[440px] lg:px-10 lg:py-10">
            <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-xl lg:text-2xl">
              Meeting Planner Incentives
            </h2>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white sm:mb-8 sm:text-[15px] lg:leading-7">
              Incentives are available at Kenya&apos;s hotels for new RFPs
              booking their meeting 2026 and beyond.
            </p>
            <Link
              href="/hotel-offers"
              className="inline-flex w-fit items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs"
            >
              Explore the Offers
              <span aria-hidden>▶</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
