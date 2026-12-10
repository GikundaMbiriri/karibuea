"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const restaurants = [
  {
    image: "/food_images/7reasons_1.webp",
    name: "Carnivore Nairobi",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/oddfellows.jpeg",
    name: "Talisman Restaurant",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/Crown-Block-CB-Texas-Style-Hot-Seafood.jpeg",
    name: "Seven Seafood & Grill",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/YO_Ranch_Steakhouse-10.avif",
    name: "Nyama Mama",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/The-Deck-and-egg-bar-interior-1-2024-TC-1-540x480.webp",
    name: "About Thyme",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/Komodo-Dallas-1-Credit-Ashley-Estave.avif",
    name: "Lord Erroll",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/18214314927276346006.jpeg",
    name: "Cultiva",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/Outdoor-Terrace-Dining-scaled-540x480.webp",
    name: "Horizon Rooftop Bar",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/CafeHerrera_Downtown_Margarita_2025.avif",
    name: "Funky Monkey Cocktail Bar",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/Meso-Maya-Overhead-shot-of-spread-1T8A2933-2.jpeg",
    name: "Ali Barbour's Cave",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/8265608279395076280.jpeg",
    name: "Thai Chi",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/saint-martin-sausage-food-2G4A9866.avif",
    name: "Hashmi BBQ",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/FM-3.webp",
    name: "Java House Westlands",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/448503448517421786.jpeg",
    name: "Mama Oliech",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/011121_MercatBistro_KathyTran_B41A5783.avif",
    name: "Brew Bistro",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
  {
    image: "/food_images/Horizon-Rooftop-_-Restaurant-Bar-___4030___-1-540x480.webp",
    name: "Sierra Brasserie",
    body: "Africa's biggest sporting event is coming in 2027. And so is our expert guide to enjoying",
  },
];

const categories = [
  "All Event Categories",
  "Nyama Choma",
  "Seafood",
  "Swahili",
  "Fine Dining",
  "Coffee & Cafes",
  "Bars & Nightlife",
];

const details = [
  { icon: "pin" as const, label: "Location" },
  { icon: "phone" as const, label: "Phone Contact" },
  { icon: "email" as const, label: "Booking Email" },
  { icon: "facebook" as const, label: "Facebook Page" },
  { icon: "instagram" as const, label: "Instagram Handle" },
  { icon: "twitter" as const, label: "Twitter Handle" },
  { icon: "website" as const, label: "Website" },
];

export default function FoodDrinkListingGrid() {
  const [displayMode, setDisplayMode] = useState<"grid" | "map">("grid");
  const [nearest, setNearest] = useState(false);
  const [perPage, setPerPage] = useState("24");
  const [page, setPage] = useState(1);

  const totalResults = 1180;
  const perPageNum = Number(perPage);
  const totalPages = Math.ceil(totalResults / perPageNum);
  const pageStart = (page - 1) * perPageNum + 1;
  const pageEnd = Math.min(page * perPageNum, totalResults);
  const visiblePages = Array.from(
    { length: Math.min(7, totalPages) },
    (_, i) => i + 1,
  );

  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 grid grid-cols-1 gap-x-6 gap-y-5 sm:mb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Search by Category
            </label>
            <select
              defaultValue="All Event Categories"
              className="h-11 w-full border border-[#00aee6]/40 bg-white px-3 text-sm text-ink outline-none focus:border-[#00aee6]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Search by Keyword
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#00aee6]"
                aria-hidden
              >
                <SearchIcon />
              </span>
              <input
                type="search"
                placeholder="Search here..."
                className="h-11 w-full border border-[#00aee6]/40 bg-white py-2.5 pl-9 pr-3 text-sm text-ink outline-none placeholder:text-muted focus:border-[#00aee6]"
              />
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Date Range
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#00aee6]"
                aria-hidden
              >
                <CalendarIcon />
              </span>
              <input
                type="text"
                placeholder="Select dates"
                readOnly
                className="h-11 w-full border border-[#00aee6]/40 bg-white py-2.5 pl-9 pr-3 text-sm text-ink outline-none placeholder:text-muted focus:border-[#00aee6]"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {["Today", "This Week", "This Weekend"].map((label) => (
                <button
                  key={label}
                  type="button"
                  className="text-[11px] font-bold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Display Mode
            </p>
            <div className="flex h-11 w-full border border-[#00aee6]">
              <button
                type="button"
                onClick={() => setDisplayMode("grid")}
                className={`flex-1 text-center text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  displayMode === "grid"
                    ? "bg-[#00aee6] text-white"
                    : "bg-white text-[#00aee6]"
                }`}
              >
                Grid
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode("map")}
                className={`flex-1 text-center text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  displayMode === "map"
                    ? "bg-[#00aee6] text-white"
                    : "bg-white text-[#00aee6]"
                }`}
              >
                Map
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Sort by Nearest to Me
            </p>
            <div className="flex h-11 w-full border border-[#00aee6]">
              <button
                type="button"
                onClick={() => setNearest(true)}
                className={`flex-1 text-center text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  nearest
                    ? "bg-[#00aee6] text-white"
                    : "bg-white text-[#00aee6]"
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setNearest(false)}
                className={`flex-1 text-center text-[11px] font-bold uppercase tracking-wide transition-colors ${
                  !nearest
                    ? "bg-[#00aee6] text-white"
                    : "bg-white text-[#00aee6]"
                }`}
              >
                No
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
              Results Per Page
            </label>
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(e.target.value);
                setPage(1);
              }}
              className="h-11 w-full border border-[#00aee6]/40 bg-white px-3 text-sm text-ink outline-none focus:border-[#00aee6]"
            >
              {["12", "24", "48"].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {restaurants.slice(0, Number(perPage)).map((spot) => (
            <article
              key={spot.name}
              className="flex h-full flex-col overflow-hidden border border-black/10 bg-white"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                <Image
                  src={spot.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5">
                <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-[15px]">
                  {spot.name}
                </h3>
                <ul className="mb-4 space-y-2">
                  {details.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center gap-2.5 text-xs text-[#00aee6] sm:text-[13px]"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden>
                        <DetailIcon name={item.icon} />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="mb-5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {spot.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto flex w-full items-center justify-end gap-2 bg-[#00aee6] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90 sm:text-xs"
                >
                  Read More
                  <span aria-hidden>▶</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <nav
          aria-label="Restaurant results pagination"
          className="mt-10 sm:mt-12 lg:mt-14"
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[#00aee6] sm:text-[11px]">
            Results {pageStart} – {pageEnd} of {totalResults}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7ec8e0] text-teal-dark transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
            >
              ‹
            </button>
            {visiblePages.map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Page ${n}`}
                aria-current={page === n ? "page" : undefined}
                onClick={() => setPage(n)}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white transition-opacity hover:opacity-90 sm:h-10 sm:w-10 ${
                  page === n ? "bg-[#d42e44]" : "bg-[#00aee6]"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7ec8e0] text-teal-dark transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
            >
              ›
            </button>
          </div>
        </nav>
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function DetailIcon({
  name,
}: {
  name: (typeof details)[number]["icon"];
}) {
  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#3b82f6]">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#22a45a]">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4.7 3 4.1 3.4 3.7 4 3.7h3.4c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.1 2.2z" />
      </svg>
    );
  }
  if (name === "email") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#e23d3d]">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#1877F2]">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#E1306C]">
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.2 7.2a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (name === "twitter") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#111]">
        <path d="M17.5 3h3.1l-6.8 7.8L22 21h-5.5l-4.3-5.6L7.4 21H4.2l7.3-8.3L2 3h5.6l3.9 5.2L17.5 3zm-1.1 16.2h1.7L7.7 4.7H5.9l10.5 14.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#00aee6]" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 3 3.8 6 3.8 9s-1.3 6-3.8 9c-2.5-3-3.8-6-3.8-9S9.5 6 12 3z" />
    </svg>
  );
}
