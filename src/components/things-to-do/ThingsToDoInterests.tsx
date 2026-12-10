"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = [
  {
    id: "attractions",
    label: "Attractions",
    tiles: [
      {
        image: "/things_to_do/7.jpg",
        title: "Attractions",
        body: "The many world-class attractions of Kenya are just what you expect: magical, immersive, and breathtaking! From bucket-list safaris to vibrant city culture, there is so much to see—you'll need these guides to help you pick the perfect adventure.",
      },
      {
        image: "/things_to_do/8.jpg",
        title: "Family Fun",
        body: "Ready for a family trip to Kenya? From wildlife encounters to unique cultural experiences, there's something for every member of the family. Grab the camera and make your way to your next unforgettable safari or coastal getaway.",
      },
      {
        image: "/things_to_do/9.jpg",
        title: "Night Life",
        body: "Where will the night take us? Nah, where will we take the night? Wherever the night takes you, Nairobi's legendary nightlife will put some serious rhythm in your step!",
      },
    ],
  },
  {
    id: "arts",
    label: "Arts & Culture",
    tiles: [
      {
        image: "/things_to_do/10.jpg",
        title: "Museums & Galleries",
        body: "Kenya's galleries, studios, and museums tell the story of the country in colour and craft. Wander the collections, meet the makers, and leave with a new favourite artist.",
      },
      {
        image: "/things_to_do/11.jpg",
        title: "Heritage & Craft",
        body: "From traditional beadwork to contemporary design, Kenya's cultural makers keep heritage alive. Follow the studios, markets, and workshops that shape the scene.",
      },
      {
        image: "/things_to_do/12.jpg",
        title: "Live Performance",
        body: "Catch the next set, recitation, or stage night. Kenya's performance calendar runs from intimate rooms to festival fields—always with a soundtrack worth staying out for.",
      },
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor & Sports",
    tiles: [
      {
        image: "/things_to_do/13.jpg",
        title: "Safaris & Trails",
        body: "Open skies, big game, and walking trails that reset the week. Kenya's parks and reserves are the outdoor chapter everyone comes for—and keeps coming back to.",
      },
      {
        image: "/things_to_do/14.jpg",
        title: "Coast & Water",
        body: "Reef, dhow, and shoreline days along the Indian Ocean. Pack light, follow the tide, and let the coast set the pace.",
      },
      {
        image: "/things_to_do/15.jpg",
        title: "Match Day Energy",
        body: "From stadium nights to pickup games in the park, Kenya plays hard. Find the fixture, join the crowd, and feel the city move with the score.",
      },
    ],
  },
  {
    id: "more",
    label: "More to Explore",
    tiles: [
      {
        image: "/things_to_do/16.jpg",
        title: "Unique Experiences",
        body: "Picnic with giraffes, chase a sunset dhow, or book the table nobody tells you about. Kenya's extras are often the stories you tell first.",
      },
      {
        image: "/things_to_do/17.jpg",
        title: "Stay a While",
        body: "From bush camps to city rooftops, the right stay frames the trip. Browse lodges, hideaways, and neighbourhood hotels that match your pace.",
      },
      {
        image: "/things_to_do/18.jpg",
        title: "Plan Your Trip",
        body: "Build the days around what you love—wildlife, food, music, or a little of everything. Start here and we'll help you map the rest.",
      },
    ],
  },
] as const;

export default function ThingsToDoInterests() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("attractions");
  const tab = tabs.find((item) => item.id === active) ?? tabs[0];
  const [top, bottom, tall] = tab.tiles;

  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-6 text-center text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-8 sm:text-3xl lg:text-4xl">
          Find Your Interests
        </h2>

        <div
          role="tablist"
          aria-label="Interest categories"
          className="mb-0 grid grid-cols-2 lg:grid-cols-4"
        >
          {tabs.map((item) => {
            const selected = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(item.id)}
                className={`h-12 px-3 text-[10px] font-extrabold uppercase tracking-wide transition-colors sm:h-14 sm:text-xs lg:text-sm ${
                  selected
                    ? "bg-[#00aee6] text-white"
                    : "border-b border-black/15 bg-white text-[#00aee6] hover:bg-[#00aee6]/10"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2">
          <InterestTile
            key={`${tab.id}-top`}
            image={top.image}
            title={top.title}
            body={top.body}
            className="min-h-[240px] sm:min-h-[260px] lg:min-h-[280px]"
          />
          <InterestTile
            key={`${tab.id}-tall`}
            image={tall.image}
            title={tall.title}
            body={tall.body}
            className="min-h-[320px] sm:row-span-2 sm:min-h-0"
          />
          <InterestTile
            key={`${tab.id}-bottom`}
            image={bottom.image}
            title={bottom.title}
            body={bottom.body}
            className="min-h-[240px] sm:min-h-[260px] lg:min-h-[280px]"
          />

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
            <CenterStar />
          </div>
        </div>
      </div>
    </section>
  );
}

function InterestTile({
  image,
  title,
  body,
  className,
}: {
  image: string;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <article className={`relative overflow-hidden ${className ?? ""}`}>
      <Image
        src={image}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-8 lg:px-10">
        <h3 className="text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl lg:text-3xl">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-white/95 sm:mt-4 sm:text-sm">
          {body}
        </p>
      </div>
    </article>
  );
}

function CenterStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-14 w-14 fill-magenta drop-shadow-lg sm:h-16 sm:w-16 lg:h-20 lg:w-20"
      aria-hidden
    >
      <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" />
    </svg>
  );
}
