import Image from "next/image";
import Link from "next/link";

export default function MeetInfraToolkit() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 sm:gap-10 lg:gap-12">
        {/* Nairobi Convention Infrastructure — left translucent panel */}
        <div
          id="convention-center"
          className="relative aspect-[5/4] min-h-[280px] w-full overflow-hidden scroll-mt-24 sm:aspect-[5/2] sm:min-h-[260px] lg:aspect-[21/9] lg:min-h-[300px]"
        >
          <Image
            src="/meet_images/infrastructure.jpg"
            alt=""
            fill
            className="object-cover object-[center_40%]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-x-0 bottom-0 flex min-h-[58%] flex-col justify-center bg-[#00aee6]/75 px-6 py-7 sm:inset-y-0 sm:left-0 sm:right-auto sm:min-h-0 sm:w-[44%] sm:max-w-[440px] sm:px-8 sm:py-8 lg:w-[40%] lg:max-w-[460px] lg:px-10 lg:py-10">
            <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-xl lg:text-2xl">
              Nairobi Convention Infrastructure Expansion
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-white sm:text-[15px] lg:leading-7">
              Nairobi and nearby smart cities are expanding convention capacity
              with new venues, upgraded facilities, and world-class meeting
              infrastructure for events of every scale.
            </p>
          </div>
        </div>

        {/* Planner Toolkit — right translucent panel */}
        <div
          id="planner-toolkit"
          className="relative aspect-[5/4] min-h-[280px] w-full overflow-hidden scroll-mt-24 sm:aspect-[5/2] sm:min-h-[260px] lg:aspect-[21/9] lg:min-h-[300px]"
        >
          <Image
            src="/meet_images/Dallas-Arts-District-Winspear-Opera-House.avif"
            alt=""
            fill
            className="object-cover object-[center_45%]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-x-0 bottom-0 flex min-h-[58%] flex-col justify-center bg-[#00aee6]/75 px-6 py-7 sm:inset-y-0 sm:left-auto sm:right-0 sm:min-h-0 sm:w-[44%] sm:max-w-[440px] sm:px-8 sm:py-8 lg:w-[40%] lg:max-w-[460px] lg:px-10 lg:py-10">
            <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-xl lg:text-2xl">
              Planner Toolkit
            </h2>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white sm:mb-8 sm:text-[15px] lg:leading-7">
              We have everything you need to help make your Kenyan event a
              massive success.
            </p>
            <Link
              href="#"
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
