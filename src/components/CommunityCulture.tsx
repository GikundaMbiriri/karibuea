import Image from "next/image";
import Link from "next/link";

export default function CommunityCulture() {
  return (
    <section id="experiences" className="bg-white px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden">
        <div className="relative aspect-[21/9] min-h-[220px] w-full sm:min-h-[280px] lg:min-h-[320px]">
          <Image
            src="/K2.jpg"
            alt="Fans celebrating with the Kenyan flag"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />

          <div className="absolute inset-0 flex items-end justify-end p-4 sm:items-center sm:p-6 lg:p-8">
            <div className="w-full max-w-[240px] bg-magenta p-5 text-white sm:max-w-[260px] sm:p-6 lg:max-w-[280px] lg:p-7">
              <h2 className="mb-3 text-base font-extrabold uppercase leading-tight tracking-wide sm:text-lg">
                CAF Africa Cup of Nations 2027™
              </h2>
              <p className="mb-5 text-xs leading-relaxed text-white/95 sm:text-sm">
                Kenya hosts the CAF Africa Cup of Nations 2027™ final and other
                matches of the most prestigious sports event on the African
                continent, more than any other host country.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
              >
                The Beautiful Game Comes to Kenya
                <span aria-hidden>▶</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
