"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const cards = [
  {
    image: "/plan_images/Dallas-Museum-of-Art-Gallery-Exhibit.jpg",
    title: "First Timer's Guide to the Kenya's Museums",
    body: "Everything you need to know before you go!",
  },
  {
    image: "/plan_images/MKTE-25-Speed-Networking-3-scaled.jpg",
    title: "The Ultimate Guide to Kenya's Expos & Events",
    body: "What's all the fuss about? Find out why we count down to Magical Kenya Expo and other expos every year.",
  },
  {
    image: "/plan_images/istockphoto-2135031499-612x612.jpg",
    title: "The First Timer's Guide to Visiting Nairobi",
    body: "What you need to know before you visit the Safari city of the world.",
  },
  {
    image: "/plan_images/istockphoto-2148955990-612x612.jpg",
    title: "Selfie Guide",
    body: "Best Selfie Spots Kenya: From neighborhood gems to hidden spots to city landmarks — here are the best picturesque spots in Kenya for your next shot.",
  },
];

export default function PlanFirstTimeGuides() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollNext() {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-guide-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.7;
    el.scrollBy({ left: step, behavior: "smooth" });
  }

  return (
    <section
      id="first-time-guides"
      className="scroll-mt-24 bg-white pt-10 sm:pt-12 lg:pt-14"
    >
      <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-4 px-6 sm:px-10 lg:px-16">
        <h2 className="text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-2xl lg:text-3xl">
          First Time Guides
        </h2>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="See more first time guides"
          className="text-2xl font-light leading-none text-[#00aee6] transition-opacity hover:opacity-70 sm:text-3xl"
        >
          ›
        </button>
      </div>

      {/*
        Purple layer starts at mid-image so photos sit half on white / half on
        purple. Scroller only uses overflow-x — no negative margins to clip.
      */}
      <div className="relative mt-8 sm:mt-10 lg:mt-12">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[5.5rem] bg-[#9C2A95] sm:top-[5.875rem] lg:top-[6.25rem]"
          aria-hidden
        />

        <div
          ref={scrollerRef}
          className="relative z-10 overflow-x-auto pb-10 sm:pb-12 lg:pb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max snap-x snap-mandatory gap-5 px-6 sm:gap-4 sm:px-10 lg:gap-5 lg:px-16">
            {cards.map((card) => (
              <article
                key={card.title}
                data-guide-card
                className="flex w-[min(280px,78vw)] shrink-0 snap-start flex-col sm:w-[300px] lg:w-[320px]"
              >
                <div className="relative mb-4 aspect-[16/10] w-full shrink-0 overflow-hidden sm:mb-5">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="340px"
                  />
                </div>
                <div className="flex flex-1 flex-col px-0.5">
                  <h3 className="mb-2.5 text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:mb-3 sm:text-[15px]">
                    {card.title}
                  </h3>
                  <p className="mb-4 text-xs leading-relaxed text-white/95 sm:mb-5 sm:text-[13px]">
                    {card.body}
                  </p>
                  <Link
                    href="#"
                    className="mt-auto inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
                  >
                    Read More
                    <span aria-hidden>▶</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
