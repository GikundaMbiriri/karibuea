import Image from "next/image";
import Link from "next/link";

export default function ExploreCauseSheCan() {
  return (
    <section className="bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-12">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden border-y-2 border-[#9C2A95]">
        <div className="relative h-[340px] w-full sm:h-[380px] lg:h-[420px]">
          <Image
            src="/explore_images/Girls_Champagne_Brunch-0042.avif"
            alt=""
            fill
            className="object-cover object-[center_25%]"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />

          {/* Translucent purple overlay flush to left of the image frame */}
          <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-[380px] flex-col justify-center bg-[#9C2A95]/75 px-6 py-8 text-white backdrop-blur-[1px] sm:w-[40%] sm:max-w-[420px] sm:px-8 sm:py-10 lg:w-[34%] lg:px-10 lg:py-12">
            <h2 className="mb-4 text-xl font-extrabold uppercase leading-tight tracking-wide sm:text-2xl lg:text-[1.75rem]">
              &apos;Cause She Can
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-white/95 sm:mb-8 sm:text-[15px] lg:leading-7">
              Meet some of the exceptional women who embody Kenya&apos;s Maverick,
              Can-Do Spirit. They aren&apos;t just breaking barriers; they&apos;re
              creating new paths for others to follow. Discover how they&apos;re
              inspiring through.
            </p>
            <Link
              href="#cause-she-can"
              className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
            >
              Discov(her) These Inspiring Women
              <span aria-hidden>▶</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
