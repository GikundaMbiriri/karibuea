import Image from "next/image";
import Link from "next/link";

export default function ExploreDestinations() {
  return (
    <section id="destinations" className="bg-white py-6 sm:py-8 lg:py-10">
      <div className="relative h-[660px] w-full overflow-hidden">
        <Image
          src="/explore_images/Community-Beer-Co.-Beer-Garden.avif"
          alt=""
          fill
          className="object-cover object-[center_45%]"
          sizes="100vw"
        />

        {/* Compact card: left-inset to page gutter, vertically centered, height from content */}
        <div className="absolute left-4 top-1/2 w-[min(78%,300px)] -translate-y-1/2 bg-[#9C2A95] px-6 py-8 text-white sm:left-6 sm:w-[min(32%,320px)] sm:px-7 sm:py-9 lg:left-8 lg:w-[min(28%,340px)] lg:px-8 lg:py-10">
          <h2 className="mb-3 text-lg font-extrabold uppercase leading-tight tracking-wide sm:text-xl lg:text-2xl">
            Destinations
          </h2>
          <p className="mb-4 text-xs leading-relaxed text-white/95 sm:mb-5 sm:text-sm lg:leading-6">
            With 100+ destinations of beach, wildlife, and cultural cravings,
            the only wrong choice is to hold yourself back.
          </p>
          <Link
            href="#discover"
            className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
          >
            Discover Where Kenyan Locals Hang
            <span aria-hidden>▸</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
