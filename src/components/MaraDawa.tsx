import Image from "next/image";
import Link from "next/link";

export default function MaraDawa() {
  return (
    <section className="bg-white px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden">
        <div className="relative aspect-[3/1] min-h-[180px] w-full sm:min-h-[220px] lg:min-h-[260px]">
          <Image
            src="/K3.jpg"
            alt="Friends socialising at a bar"
            fill
            className="object-cover object-[center_30%]"
            sizes="100vw"
          />

          {/* Card flush to top, right, and bottom of the image */}
          <div className="absolute inset-y-0 right-0 flex w-[42%] max-w-[340px] flex-col justify-center bg-magenta/85 p-4 text-white backdrop-blur-[2px] sm:w-[36%] sm:max-w-[360px] sm:p-6 lg:w-[32%] lg:max-w-[380px] lg:px-7 lg:py-6">
            <h2 className="mb-3 text-base font-extrabold uppercase leading-tight tracking-wide sm:text-lg lg:text-xl">
              The Mara Dawa Drinkup Cup
            </h2>
            <p className="mb-4 text-xs leading-relaxed text-white/95 sm:mb-5 sm:text-sm">
              A country-wide competition featuring AFCON 2027™ inspired drinks
              from top restaurants and hangout joints across Kenya. Vote now to
              crown the Mara Dawa champion!
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
            >
              Sip. Vote. Win.
              <span aria-hidden>▶</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
