"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Right-pointing arrowhead — blue band fills the notch into the photo */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/plan_images/Cafe-Pacific-Bar-highland-park-vilage-bar.jpeg",
    title: "Food & Drink",
    body: "Kenya is a blend of international cultures mixed with the tried and true flavors of the world and it shows in the amazing variety of dining options spread throughout the country.",
    href: "/food-drink",
  },
  {
    image: "/plan_images/Omni-Dallas-Hotel-Patio-Event-State-Fair-DSC_5373.jpg",
    title: "Food & Drink",
    body: "Kenya is a blend of international cultures mixed with the tried and true flavors of the world and it shows in the amazing variety of dining options spread throughout the country.",
    href: "/food-drink",
  },
  {
    image: "/plan_images/Klyde-Warren-Park-Skyline-View-with-Food-trucks.jpg",
    title: "Food & Drink",
    body: "Kenya is a blend of international cultures mixed with the tried and true flavors of the world and it shows in the amazing variety of dining options spread throughout the country.",
    href: "/food-drink",
  },
];

export default function PlanMoreLocalCulture() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      <div className="relative z-20 mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
          More Local Culture
        </h2>
      </div>

      {/* Title gap; chevron image breaks up into the white above the cyan band */}
      <div className="relative mt-14 overflow-visible pb-10 sm:mt-16 sm:pb-12 lg:mt-20 lg:pb-14">
        <div className="relative min-h-[210px] overflow-visible bg-[#00aee6] sm:min-h-[240px] lg:min-h-[260px]">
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

            <div className="relative z-0 col-span-7 flex min-w-0 flex-col justify-center py-8 pl-6 pr-8 sm:col-span-8 sm:pl-10 sm:pr-12 lg:pl-14 lg:pr-14">
              <h3 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                {slide.title}
              </h3>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white sm:mb-6 sm:text-sm lg:text-base lg:leading-7">
                {slide.body}
              </p>
              <Link
                href={slide.href}
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                Learn More
                <span aria-hidden>▶</span>
              </Link>

              <div
                className="mt-6 flex items-center justify-end gap-2.5 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Local culture slides"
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
                        ? "h-2.5 w-2.5 bg-[#5a7a88]"
                        : "h-2.5 w-2.5 bg-white hover:bg-white/80"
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
