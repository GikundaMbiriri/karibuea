"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Same arrowhead clip as FoodDrinkJoints / DestinationNews / ThingsToDoAwardees */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/explore_images/126558261.jpg",
    title: "Destinations",
    body: "With 100+ destinations of beach, wildlife, and cultural cravings, the only wrong choice is to hold yourself back.",
  },
  {
    image: "/explore_images/Art-Park-Trinity-Groves-Outdoor-Space.avif",
    title: "Destinations",
    body: "With 100+ destinations of beach, wildlife, and cultural cravings, the only wrong choice is to hold yourself back.",
  },
  {
    image: "/explore_images/downtown_klyde_warren_park_drone_2022-1.avif",
    title: "Destinations",
    body: "With 100+ destinations of beach, wildlife, and cultural cravings, the only wrong choice is to hold yourself back.",
  },
  {
    image: "/explore_images/Ferris_Wheel-0018-1440x960.avif",
    title: "Destinations",
    body: "With 100+ destinations of beach, wildlife, and cultural cravings, the only wrong choice is to hold yourself back.",
  },
  {
    image: "/explore_images/Canon-bridge-2-scaled.avif",
    title: "Destinations",
    body: "With 100+ destinations of beach, wildlife, and cultural cravings, the only wrong choice is to hold yourself back.",
  },
];

export default function ExploreDestinationsChevron() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  return (
    <section className="bg-white">
      {/* White letterbox lets the chevron image break out above/below the purple band */}
      <div className="relative overflow-visible py-10 sm:py-12 lg:py-14">
        <div className="relative min-h-[210px] overflow-visible bg-[#9C2A95] sm:min-h-[240px] lg:min-h-[260px]">
          <div className="relative mx-auto grid min-h-[inherit] w-full max-w-[1200px] grid-cols-12 items-center px-6 sm:px-10 lg:px-16">
            <div className="relative z-10 col-span-5 flex items-end justify-start self-end sm:col-span-4 lg:col-span-4">
              <div
                className="relative -mt-14 aspect-[4/5] w-[92%] max-w-[380px] sm:-mt-16 sm:w-[95%] lg:-mt-[4.5rem]"
                style={{ clipPath: chevronClip }}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 40vw, 28vw"
                  priority
                />
              </div>
            </div>

            <div className="relative col-span-7 flex min-w-0 flex-col justify-center py-8 pl-4 pr-0 sm:col-span-8 sm:pl-8 lg:pl-10">
              <h2 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                {slide.title}
              </h2>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                {slide.body}
              </p>
              <Link
                href="#discover"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Discover Where Kenyan Locals Hang
                <span aria-hidden>▶</span>
              </Link>

              <div
                className="mt-6 flex items-center justify-end gap-2.5 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Destination slides"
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
