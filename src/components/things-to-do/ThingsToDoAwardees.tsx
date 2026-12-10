"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** Same arrowhead clip as FoodDrinkJoints / DestinationNews */
const chevronClip = "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

const slides = [
  {
    image: "/things_to_do/5.jpg",
    title: "15 Best Culinary Joints in Nairobi",
    body: "15 spots to get world-class cuisine! Nairobi is known for its take on barbecue. From the smoky meats to the savory sides, these Kenyan barbecue joints will satisfy your cravings.",
    cta: "Fine Dining Guide Kenya",
    href: "/food-drink",
  },
  {
    image: "/things_to_do/6.jpg",
    title: "Celebrate Kenya's Culinary Awardees",
    body: "The MICHELIN Guide, renowned worldwide for its rigorous and highly coveted ratings, is a hallmark of culinary excellence,",
    cta: "Fine Dining Guide Kenya",
    href: "/food-drink",
  },
];

export default function ThingsToDoAwardees() {
  const [active, setActive] = useState(1);
  const slide = slides[active];

  return (
    <section className="bg-white">
      {/* White letterbox lets the chevron image break out above/below the orange band */}
      <div className="relative overflow-visible py-10 sm:py-12 lg:py-14">
        <div className="relative min-h-[210px] overflow-visible bg-[#e7671e] sm:min-h-[240px] lg:min-h-[260px]">
          <div className="relative mx-auto grid min-h-[inherit] w-full max-w-[1200px] grid-cols-12 items-center px-6 sm:px-10 lg:px-16">
            <div className="relative z-10 col-span-5 flex items-center justify-start self-center sm:col-span-4 lg:col-span-4">
              <div
                className="relative -my-8 aspect-[5/4] w-[92%] max-w-[420px] sm:-my-10 sm:w-[95%] lg:-my-12"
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
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                {slide.body}
              </p>
              <Link
                href={slide.href}
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                {slide.cta}
                <span aria-hidden>▶</span>
              </Link>

              <div
                className="mt-6 flex items-center justify-end gap-2.5 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Feature slides"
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
