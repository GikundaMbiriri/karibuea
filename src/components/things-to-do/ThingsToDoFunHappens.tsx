import Image from "next/image";
import Link from "next/link";

export default function ThingsToDoFunHappens() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-12 lg:gap-3">
          <article className="relative min-h-[380px] overflow-hidden sm:min-h-[440px] lg:col-span-7 lg:min-h-[560px]">
            <Image
              src="/things_to_do/19.jpg"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10">
              <h3 className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl lg:text-4xl">
                Fun Happens Here
              </h3>
              <Link
                href="#"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
              >
                Learn More
                <span aria-hidden>▸</span>
              </Link>
            </div>
          </article>

          <div className="flex flex-col gap-2.5 sm:gap-3 lg:col-span-5">
            <article className="relative min-h-[200px] flex-1 overflow-hidden sm:min-h-[230px] lg:min-h-0">
              <Image
                src="/things_to_do/20.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-black/40" aria-hidden />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-8">
                <h3 className="max-w-sm text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:text-lg lg:text-xl">
                  Experience Unparalleled Shopping
                </h3>
                <Link
                  href="#"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
                >
                  Learn More
                  <span aria-hidden>▸</span>
                </Link>
              </div>
            </article>

            <article className="relative min-h-[200px] flex-1 overflow-hidden sm:min-h-[230px] lg:min-h-0">
              <Image
                src="/things_to_do/21.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-black/40" aria-hidden />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-8">
                <h3 className="max-w-sm text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:text-lg lg:text-xl">
                  Poolside Cabanas &amp; The Deep End Bar
                </h3>
                <Link
                  href="#"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
                >
                  Learn More
                  <span aria-hidden>▸</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
