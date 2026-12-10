import Image from "next/image";
import Link from "next/link";

export default function MeetVenuesVendors() {
  return (
    <section id="venues" className="scroll-mt-24 bg-white pt-10 sm:pt-12 lg:pt-14">
      {/*
        Cyan band starts mid-image so the photo sits partly on white above
        and mostly on the blue — same bleed pattern as First Time Guides.
      */}
      <div className="relative mt-8 sm:mt-10 lg:mt-12">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[7.5rem] bg-[#00aee6] sm:top-[9rem] lg:top-[10.5rem]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto max-w-[520px] px-6 pb-12 sm:max-w-[580px] sm:px-10 sm:pb-14 lg:max-w-[620px] lg:px-0 lg:pb-16">
          <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden sm:mb-6 lg:mb-7">
            <Image
              src="/meet_images/ATT-Discovery-District-Exterior.avif"
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 760px"
            />
          </div>

          <h2 className="mb-3 text-xl font-extrabold uppercase tracking-wide text-white sm:mb-4 sm:text-2xl lg:text-[1.75rem]">
            Venues &amp; Vendors
          </h2>
          <p className="mb-5 max-w-xl text-sm leading-relaxed text-white sm:mb-6 sm:text-[15px] sm:leading-7">
            Find event venues and meeting service providers anywhere in Kenya.
            Search by Nairobi neighborhood—including Westlands, Karen, CBD,
            Upper Hill—or coastal destinations like Mombasa and Diani.
          </p>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs"
          >
            Read More
            <span aria-hidden>▶</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
