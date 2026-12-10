import Image from "next/image";
import Link from "next/link";

export default function CityscapeFeature() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="mb-6 text-xl font-extrabold uppercase tracking-wide text-teal-light sm:mb-8 sm:text-2xl lg:mb-10 lg:text-3xl">
          Gear Up for Glory
        </h2>

        <div className="relative aspect-[21/9] min-h-[280px] w-full overflow-hidden sm:min-h-[340px] lg:min-h-[400px]">
          <Image
            src="/K29.jpg"
            alt="Karibu swag shop models"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />

          <div className="absolute inset-0 flex items-center justify-end p-4 sm:p-6 lg:p-8 xl:p-10">
            <div className="w-full max-w-[260px] bg-teal p-5 text-white sm:max-w-[300px] sm:p-6 lg:max-w-[340px] lg:p-8">
              <h3 className="mb-4 text-lg font-extrabold uppercase leading-tight tracking-wide sm:text-xl lg:text-2xl">
                Karibu Swag Shop Is Here!
              </h3>
              <p className="mb-6 text-xs leading-relaxed text-white/95 sm:mb-8 sm:text-sm">
                Your gateway to hand-selected merch that lets you show your
                pride out loud. From iconic jerseys to limited-edition
                collaborations with local artists, you&apos;ll be looking sharp,
                feeling bold, and confidently embodying the spirit of AFRICA.
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
              >
                Shop Now
                <span aria-hidden>▶</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
