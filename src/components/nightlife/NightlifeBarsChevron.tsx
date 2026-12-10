"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Same arrowhead clip as DestinationNews / FoodDrinkJoints / ExploreDestinationsChevron */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/night_life/big-d-holiday-sippin-santa-bar-1T8A0198.jpeg",
    title: "The 15 Best Bars in Nairobi",
    body: "The Mara Dawa is a self-guided tour of the best bars and pubs in Kenya. Download the free pass below to start the tour and collect points to claim prizes as you sip your way around.",
  },
  {
    image: "/night_life/s_BowlGames-Bar-Area-.jpeg",
    title: "The 15 Best Bars in Nairobi",
    body: "The Mara Dawa is a self-guided tour of the best bars and pubs in Kenya. Download the free pass below to start the tour and collect points to claim prizes as you sip your way around.",
  },
];

export default function NightlifeBarsChevron() {
  const [active, setActive] = useState(1);
  const slide = slides[active];

  return (
    <section className="bg-white py-8 lg:py-12">
      <div className="relative overflow-visible py-8 sm:py-10 lg:py-12">
        <div className="relative min-h-[210px] overflow-visible bg-teal-deep sm:min-h-[240px] lg:min-h-[260px]">
          <div className="relative mx-auto grid min-h-[inherit] max-w-[1200px] grid-cols-12 items-center px-6 sm:px-10 lg:px-16">
            <div className="relative z-10 col-span-5 flex items-end justify-start self-end sm:col-span-4 lg:col-span-4">
              <div
                className="relative -mt-16 aspect-[10/9] w-[92%] max-w-[420px] sm:-mt-[4.5rem] sm:w-[95%] lg:-mt-20"
                style={{ clipPath: chevronClip }}
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 40vw, 28vw"
                />
              </div>
            </div>

            <div className="relative col-span-7 flex min-w-0 flex-col justify-center py-8 pl-4 pr-0 sm:col-span-8 sm:pl-8 lg:pl-10">
              <h2 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                {slide.title}
              </h2>
              <p className="mb-5 max-w-xl text-xs font-normal leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                {slide.body}
              </p>
              <Link
                href="#bars"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Learn More
                <span aria-hidden>▶</span>
              </Link>

              <div
                className="mt-6 flex items-center justify-end gap-2 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Best bars slides"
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
                        : "h-2 w-2 bg-white/35 hover:bg-white/55"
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
