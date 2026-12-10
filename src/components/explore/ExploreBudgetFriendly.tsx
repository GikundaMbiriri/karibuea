"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Same arrowhead clip as ExploreDestinationsChevron */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/explore_images/Nightlife2.jpg",
    title: "Kenya on a Budget Guide",
    body: "Nairobi may have a reputation for Glitz and Glamour, but there's plenty to experience without breaking the bank.",
  },
  {
    image: "/explore_images/Highland-Park-Village-Night.avif",
    title: "Kenya on a Budget Guide",
    body: "Nairobi may have a reputation for Glitz and Glamour, but there's plenty to experience without breaking the bank.",
  },
  {
    image: "/explore_images/Shopping-0318.avif",
    title: "Kenya on a Budget Guide",
    body: "Nairobi may have a reputation for Glitz and Glamour, but there's plenty to experience without breaking the bank.",
  },
  {
    image: "/explore_images/ATT-Stadium-2.avif",
    title: "Kenya on a Budget Guide",
    body: "Nairobi may have a reputation for Glitz and Glamour, but there's plenty to experience without breaking the bank.",
  },
  {
    image: "/explore_images/Transportation-McKinney-Avenue-Trolley_rgb_l.avif",
    title: "Kenya on a Budget Guide",
    body: "Nairobi may have a reputation for Glitz and Glamour, but there's plenty to experience without breaking the bank.",
  },
];

export default function ExploreBudgetFriendly() {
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
      <div className="relative z-20 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
          Budget Friendly Experiences
        </h2>
      </div>

      {/* Gap clears the title; chevron still breaks into white above the purple band */}
      <div className="relative mt-14 overflow-visible pb-10 sm:mt-16 sm:pb-12 lg:mt-20 lg:pb-14">
        <div className="relative min-h-[210px] overflow-visible bg-[#9C2A95] sm:min-h-[240px] lg:min-h-[260px]">
          <div className="relative mx-auto grid min-h-[inherit] w-full max-w-[1200px] grid-cols-12 items-center px-6 sm:px-10 lg:px-16">
            <div className="relative z-0 col-span-5 flex items-end justify-start self-end sm:col-span-4 lg:col-span-4">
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

            <div className="relative z-10 col-span-7 flex min-w-0 flex-col justify-center py-8 pl-8 pr-10 sm:col-span-8 sm:pl-12 sm:pr-12 lg:pl-16 lg:pr-14">
              <h3 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                {slide.title}
              </h3>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                {slide.body}
              </p>
              <Link
                href="#budget"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Don&apos;t Break the Bank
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
                aria-label="Budget experience slides"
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
