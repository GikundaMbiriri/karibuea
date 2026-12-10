import Image from "next/image";
import Link from "next/link";

export default function StorySection() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="mb-5 text-xl font-extrabold uppercase tracking-wide text-magenta sm:mb-6 sm:text-2xl">
          Culinary Excellence Guide
        </h2>

        <div className="relative aspect-[21/9] min-h-[260px] w-full overflow-hidden sm:min-h-[320px] lg:min-h-[380px]">
          <Image
            src="/K23.avif"
            alt="Gourmet salad with tomatoes and basil"
            fill
            className="object-cover"
            sizes="100vw"
          />

          <div className="absolute inset-0 flex items-stretch justify-start">
            <div className="flex w-full max-w-md flex-col justify-center bg-teal/80 px-6 py-8 text-white backdrop-blur-[2px] sm:max-w-lg sm:px-8 sm:py-10 lg:max-w-xl lg:px-10 lg:py-12">
              <h3 className="mb-4 text-xl font-extrabold uppercase leading-tight tracking-wide sm:text-2xl lg:text-[1.65rem]">
                Celebrate Kenya&apos;s Culinary Awardees
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-white/95 sm:text-base">
                The MICHELIN Guide, renowned worldwide for its rigorous and
                highly coveted ratings, is a hallmark of culinary excellence,
                recognizing restaurants that demonstrate exceptional quality,
                creativity, and skill.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-80"
              >
                Fine Dining Guide Kenya
                <span aria-hidden>▸</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
