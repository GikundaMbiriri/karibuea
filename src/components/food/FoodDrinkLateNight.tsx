import Image from "next/image";
import Link from "next/link";

export default function FoodDrinkLateNight() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-0">
          <article className="relative min-h-[380px] overflow-hidden sm:min-h-[440px] lg:col-span-7 lg:min-h-[520px]">
            <Image
              src="/food_images/448503448517421786.jpeg"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-14">
              <p className="mb-3 text-xs font-medium text-white/90 sm:text-sm">
                Sponsored by...
              </p>
              <h3 className="mb-4 text-2xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-3xl lg:text-4xl">
                8 Places Open Late
              </h3>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base">
                Looking for entertainment into the wee hours of the night? Kenya
                has a plethora of late-night activities that don&apos;t have to
                involve drinking and can be fun for the family too.
              </p>
              <Link
                href="#"
                className="text-xs font-bold uppercase tracking-widest text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:text-sm"
              >
                See the List
              </Link>
            </div>
          </article>

          <article className="relative min-h-[280px] overflow-hidden sm:min-h-[320px] lg:col-span-4 lg:col-start-9 lg:min-h-[360px]">
            <Image
              src="/food_images/8265608279395076280.jpeg"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-7">
              <p className="mb-3 text-xs font-medium text-white/90 sm:text-sm">
                Reservations for dinner...
              </p>
              <h3 className="mb-5 text-xl font-extrabold uppercase leading-snug tracking-wide text-white sm:text-2xl lg:text-[1.65rem]">
                A Culinary Experience Above Nairobi
              </h3>
              <Link
                href="#"
                className="text-xs font-bold uppercase tracking-widest text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:text-sm"
              >
                Make Your Reservation
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
