"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Right-pointing arrowhead — cyan band fills the notch into the photo */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/meet_images/24079-Jon_Batiste_3_-_photo_by_Jay_Simon-2.jpeg",
    eyebrow: "Activating your event in the heart of Kenya's creative hub.",
    title: "'Cause We Can",
    body: "Set against the backdrop of Nairobi's vibrant contemporary art renaissance, our creative scene offers the perfect stage to elevate your next meeting into a masterpiece.",
  },
  {
    image: "/meet_images/Dallas-Arts-District-Winspear-Opera-House.avif",
    eyebrow: "Activating your event in the heart of Kenya's creative hub.",
    title: "'Cause We Can",
    body: "From world-class performance halls to intimate galleries, Kenya's creative venues turn every agenda into an unforgettable cultural experience.",
  },
  {
    image: "/meet_images/Entertainment.jpeg",
    eyebrow: "Activating your event in the heart of Kenya's creative hub.",
    title: "'Cause We Can",
    body: "Celebrate after sessions with nightlife, live music, and entertainment that keeps your delegates talking long after the last agenda item.",
  },
  {
    image: "/meet_images/6672513441015013068.jpeg",
    eyebrow: "Activating your event in the heart of Kenya's creative hub.",
    title: "'Cause We Can",
    body: "Private venues ready for keynotes, galas, and networking — staged with the energy and warmth that only Kenya delivers.",
  },
];

export default function MeetCreativeHub() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  function prev() {
    setActive((i) => (i === 0 ? slides.length - 1 : i - 1));
  }

  function next() {
    setActive((i) => (i === slides.length - 1 ? 0 : i + 1));
  }

  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      {/* Full-bleed cyan band; chevron image breaks up into the white above */}
      <div className="relative mt-4 overflow-visible pb-10 sm:mt-6 sm:pb-12 lg:mt-8 lg:pb-14">
        <div className="relative min-h-[220px] overflow-visible bg-[#00aee6] sm:min-h-[250px] lg:min-h-[280px]">
          <div className="relative mx-auto grid min-h-[inherit] w-full max-w-[1200px] grid-cols-12 items-center px-6 sm:px-10 lg:px-16">
            <div className="relative z-10 col-span-5 flex items-end justify-start self-end sm:col-span-4 lg:col-span-4">
              <div
                className="relative -mt-10 aspect-[4/5] w-[85%] max-w-[340px] sm:-mt-12 sm:w-[90%] lg:-mt-14"
                style={{ clipPath: chevronClip }}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 40vw, 28vw"
                />
              </div>
            </div>

            <div className="relative z-0 col-span-7 flex min-w-0 flex-col justify-center py-8 pl-6 pr-10 sm:col-span-8 sm:pl-10 sm:pr-12 lg:pl-14 lg:pr-14">
              <p className="mb-2 font-display text-[10px] font-medium uppercase italic tracking-[0.12em] text-white/95 sm:mb-3 sm:text-[11px] lg:text-xs">
                {slide.eyebrow}
              </p>
              <h2 className="mb-3 text-2xl font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-4 sm:text-3xl lg:text-4xl">
                {slide.title}
              </h2>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white sm:mb-6 sm:text-sm lg:text-base lg:leading-7">
                {slide.body}
              </p>
              <Link
                href="#venues"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Learn More
                <span aria-hidden>▶</span>
              </Link>

              <div className="absolute right-0 top-3 hidden flex-row items-center gap-2 sm:flex lg:top-4">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={prev}
                  className="px-0.5 text-3xl font-light leading-none text-white transition-opacity hover:opacity-70 lg:text-4xl"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={next}
                  className="px-0.5 text-3xl font-light leading-none text-white transition-opacity hover:opacity-70 lg:text-4xl"
                >
                  ›
                </button>
              </div>

              <div
                className="mt-6 flex items-center justify-end gap-2.5 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Creative hub slides"
              >
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all ${
                      i === active
                        ? "h-2.5 w-2.5 bg-white"
                        : "h-2 w-2 bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
