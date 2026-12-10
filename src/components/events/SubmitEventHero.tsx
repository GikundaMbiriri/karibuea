import Image from "next/image";

export default function SubmitEventHero() {
  return (
    <section className="relative h-[72vh] min-h-[500px] w-full overflow-hidden sm:h-[82vh] sm:min-h-[600px] lg:h-[90vh] lg:min-h-[680px]">
      <Image
        src="/events_images/images (3).jpeg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-wide text-white">
            <span className="block">Submit</span>
            <span className="block">Your Event</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
