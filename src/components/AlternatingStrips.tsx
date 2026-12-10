import Image from "next/image";
import Link from "next/link";

export default function AlternatingStrips() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="relative aspect-[21/9] min-h-[280px] w-full overflow-hidden sm:min-h-[340px] lg:min-h-[400px]">
          <Image
            src="/K33.jpg"
            alt="Nairobi city skyline at dusk"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />

          <div className="absolute inset-0 flex items-center p-4 sm:p-6 lg:p-8 xl:p-10">
            <div className="w-full max-w-[240px] bg-magenta p-5 text-white sm:max-w-[280px] sm:p-6 lg:max-w-[320px] lg:p-8">
              <h2 className="mb-4 text-xl font-extrabold uppercase leading-tight tracking-wide sm:text-2xl lg:text-[1.75rem]">
                Nairobi
                <br />
                CityPass®
              </h2>
              <p className="mb-6 text-xs leading-relaxed text-white/95 sm:mb-8 sm:text-sm">
                The vacation days are blocked off and the dog walker is
                scheduled. It&apos;s time to secure tickets to see the best
                attractions in town!
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
              >
                Learn More
                <span aria-hidden>▶</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
