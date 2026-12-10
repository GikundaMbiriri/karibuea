import Image from "next/image";

export default function HotelOffersHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/hotel_images/Thompson-Dallas-P028-Premier-King.jpeg"
          alt=""
          fill
          priority
          className="object-cover object-[center_45%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="max-w-[12ch] text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold uppercase leading-[0.95] tracking-wide text-white">
              Hotel Offers
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
