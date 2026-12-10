"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const slides = [
  {
    image: "/K6.jpeg",
    date: "July 14",
    title: "Sarit Centre Rooftop",
    body: "A countrywide competition featuring AFCON 2027™ inspired drinks from top restaurants across Nairobi. Vote now to crown the Mara Dawa champion!",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "July 18",
    title: "Westlands Night Market",
    body: "Street food, live music, and AFCON watch parties under the lights. Bring your friends and taste Nairobi after dark.",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "July 21",
    title: "Two Rivers Terrace",
    body: "Signature cocktails and skyline views collide for an evening of flavour, football, and city energy.",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "July 25",
    title: "The Alchemist Garden",
    body: "Garden seating, creative pours, and a festive crowd cheering every goal of the tournament.",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "July 28",
    title: "Kilimani Social",
    body: "Neighbourhood hangouts serving AFCON-inspired mixes — vote for your favourite local pour.",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "August 1",
    title: "Coastal Pop-Up",
    body: "Swahili flavours meet tournament spirit in a one-night coastal takeover you will not want to miss.",
    cta: "Sip. Vote. Win.",
  },
  {
    image: "/K6.jpeg",
    date: "August 4",
    title: "Final Whistle Party",
    body: "Celebrate the beautiful game with the city's best bartenders as the tournament reaches its peak.",
    cta: "Sip. Vote. Win.",
  },
];

/** Full arrowhead on the right — tip sits clearly inside the frame */
const chevronClip =
  "polygon(0% 0%, 72% 0%, 100% 50%, 72% 100%, 0% 100%)";

export default function DestinationNews() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  return (
    <section id="news" className="bg-white py-8 lg:py-12">
      {/* White letterbox above/below; teal breaks out to full viewport width */}
      <div className="relative overflow-visible py-8 sm:py-10 lg:py-12">
        <div className="relative min-h-[210px] overflow-visible bg-teal sm:min-h-[240px] lg:min-h-[260px]">
          <div className="relative mx-auto grid min-h-[inherit] max-w-[1400px] grid-cols-12 items-center px-4 sm:px-6 lg:px-8">
            {/*
              Image sits in left ~1/3 of the content area (not full extreme width).
              Tip of chevron ends before the text columns.
            */}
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
                  priority
                />
              </div>
            </div>

            {/* Text starts with a clear gutter after the arrow tip */}
            <div className="relative col-span-7 flex min-w-0 flex-col justify-center py-8 pl-4 pr-0 sm:col-span-8 sm:pl-8 lg:pl-10">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs">
                {slide.date}
              </p>
              <h2 className="mb-3 text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-3xl">
                {slide.title}
              </h2>
              <p className="mb-5 max-w-xl text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm lg:text-base">
                {slide.body}
              </p>
              <Link
                href="#"
                className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
              >
                {slide.cta}
                <span aria-hidden>▶</span>
              </Link>

              <div
                className="mt-6 flex items-center justify-end gap-2 sm:absolute sm:bottom-5 sm:right-0 sm:mt-0 lg:bottom-6"
                role="tablist"
                aria-label="Event slides"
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
