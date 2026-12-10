"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const events = [
  {
    image: "/events_images/YVenrbHXma-1784717721.jpg",
    date: "Saturday, 15 August 2026",
    title: "Engage: Good. Bad. Ugly",
    body: "A night of bold conversation, live performances, and stories that cut through the noise. Join hosts and guests for an evening you will not forget.",
    schedule: "Saturday, 15 August 2026 from 6:30 PM to 10:00 PM",
  },
  {
    image: "/events_images/House-of-Blues-House-of-Blues.jpeg",
    date: "Friday, 21 August 2026",
    title: "Nairobi Night Market Live",
    body: "Street food, local makers, and live sets under the lights. Wander the stalls, sample the city, and stay for the late soundtrack.",
    schedule: "Friday, 21 August 2026 from 5:00 PM to 11:00 PM",
  },
  {
    image:
      "/events_images/Dallas-Farmers-Market-Children-Painting-PhotoCredit_DallasFarmersMarket6.avif",
    date: "Sunday, 23 August 2026",
    title: "Family Art in the Park",
    body: "Hands-on workshops, outdoor painting, and family-friendly performances across the green. Bring the kids and make the afternoon colourful.",
    schedule: "Sunday, 23 August 2026 from 10:00 AM to 4:00 PM",
  },
  {
    image:
      "/events_images/24079-Jon_Batiste_3_-_photo_by_Jay_Simon-1-1200x800-5b2df79.avif",
    date: "Saturday, 29 August 2026",
    title: "Coastal Beats Open Air",
    body: "Sunset stages, Swahili rhythms, and chart-topping guests by the shore. Pack a blanket and settle in for a night of sound.",
    schedule: "Saturday, 29 August 2026 from 4:00 PM to 11:30 PM",
  },
  {
    image: "/events_images/BzutgnAIaY-1786064981.jpg",
    date: "Thursday, 3 September 2026",
    title: "Rooftop Jazz Sessions",
    body: "Intimate sets above the city skyline with signature pours and soft lighting. Perfect for midweek reset energy.",
    schedule: "Thursday, 3 September 2026 from 7:00 PM to 10:30 PM",
  },
  {
    image: "/events_images/vGM8pkmP1W-1785153487.png",
    date: "Saturday, 5 September 2026",
    title: "Blankets & Wine Preview",
    body: "An early taste of the season's lineup with surprise guests, picnic vibes, and community energy on the field.",
    schedule: "Saturday, 5 September 2026 from 1:00 PM to 9:00 PM",
  },
  {
    image: "/events_images/Spark-portrait_2026-06-30-013747_piyd.avif",
    date: "Wednesday, 9 September 2026",
    title: "Spoken Word Smash Night",
    body: "Poets, storytellers, and first-timers share the mic. Expect sharp lines, big applause, and an open community feel.",
    schedule: "Wednesday, 9 September 2026 from 6:00 PM to 9:00 PM",
  },
  {
    image: "/events_images/images (2).jpeg",
    date: "Friday, 11 September 2026",
    title: "Champions Restaurant Week Kickoff",
    body: "Chef specials, tasting menus, and citywide tables celebrating Kenya's dining scene. Book early — seats go fast.",
    schedule: "Friday, 11 September 2026 from 12:00 PM to 10:00 PM",
  },
];

const categories = [
  "All Event Categories",
  "Music",
  "Family",
  "Food & Drink",
  "Free",
  "Arts",
  "Nightlife",
];

export default function EventsUpcoming() {
  const [displayMode, setDisplayMode] = useState<"grid" | "map">("grid");
  const [nearest, setNearest] = useState(false);
  const [perPage, setPerPage] = useState("24");
  const [page, setPage] = useState(1);

  const totalResults = 1196;
  const perPageNum = Number(perPage);
  const totalPages = Math.ceil(totalResults / perPageNum);
  const pageStart = (page - 1) * perPageNum + 1;
  const pageEnd = Math.min(page * perPageNum, totalResults);
  const visiblePages = Array.from(
    { length: Math.min(7, totalPages) },
    (_, i) => i + 1,
  );

  return (
    <section id="upcoming-events" className="scroll-mt-28 bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1200px] px-8 sm:px-12 lg:px-16 xl:px-20">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-2xl lg:text-3xl">
          Upcoming Events
        </h2>

        {/* Filters — two aligned rows across three columns */}
        <div className="mb-10 grid grid-cols-1 gap-x-6 gap-y-5 sm:mb-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {/* Row 1 */}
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

          {/* Row 2 — aligned across columns */}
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

        {/* Event cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {events.slice(0, Number(perPage)).map((event) => (
            <article
              key={event.title}
              className="flex h-full flex-col bg-white"
            >
              <div className="relative mb-4 aspect-[4/3] w-full shrink-0 overflow-hidden">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-1">
                <p className="mb-1.5 text-[11px] text-[#00aee6] sm:text-xs">
                  {event.date}
                </p>
                <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:text-[15px]">
                  {event.title}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {event.body}
                </p>
                <p className="mb-5 flex items-start gap-1.5 text-[11px] leading-snug text-[#00aee6] sm:text-xs">
                  <span aria-hidden className="mt-0.5 shrink-0">
                    <ClockIcon />
                  </span>
                  <span>{event.schedule}</span>
                </p>
                <Link
                  href="#"
                  className="mt-auto inline-flex w-fit items-center gap-2 bg-[#00aee6] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90 sm:text-xs"
                >
                  Read More
                  <span aria-hidden>▶</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <nav
          aria-label="Event results pagination"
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

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
