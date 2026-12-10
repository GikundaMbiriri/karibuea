"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const deals = [
  {
    image: "/hotel_images/imperial kisumu.jpeg",
    property: "Imperial Hotel Kisumu",
    package: "Discover Kisumu",
    body: "Explore the lakeside city with easy access to local markets, waterfront walks, and cultural spots. Package includes breakfast and flexible late checkout for weekend explorers.",
    category: "City Breaks",
  },
  {
    image: "/hotel_images/crowne-plaza-nairobi.jpeg",
    property: "Crowne Plaza Nairobi Airport",
    package: "Corporate Travel Partners Earn Bonus Loyalty Points!",
    body: "Touch down and unwind by the pool after your flight. Corporate partners enjoy bonus loyalty points, quick airport transfers, and a smooth start to every Nairobi trip.",
    category: "Business",
  },
  {
    image: "/hotel_images/Hemingways.jpg",
    property: "Hemingways Nairobi",
    package: "East African Resident Staycation",
    body: "Special staycation rates for East African residents — elegant suite comfort, serene gardens, and the kind of quiet luxury that makes a weekend feel like a real escape.",
    category: "Staycation",
  },
  {
    image: "/hotel_images/Majlis.jpeg",
    property: "The Majlis Resort Lamu",
    package: "The Romance Edit",
    body: "A romantic Lamu getaway with private poolside moments, island breezes, and thoughtfully curated couple experiences on the archipelago.",
    category: "Romance",
  },
  {
    image: "/hotel_images/grand royal.jpg",
    property: "Grand Royal Swiss Hotel Kisumu",
    package: "Sip & Savor Package",
    body: "Whether you are winding down from regional business meetings or exploring the lakeside, grab a signature drink and enjoy two complimentary happy hour cocktails.",
    category: "Dining",
  },
  {
    image: "/hotel_images/Boma_Inn_Eldoret_2.jpeg",
    property: "Boma Inn Eldoret",
    package: "Parent's Weekend Package",
    body: "Settle into Boma Inn for Eldoret university parent weekends. Package includes a hearty breakfast buffet, secure valet parking, and thoughtful extras to make your campus visits and family time seamless.",
    category: "Family",
  },
  {
    image: "/hotel_images/movenpick.jpg",
    property: "Mövenpick Hotel & Residences",
    package: "Sip & Savor Package",
    body: "Whether you are heading out to explore Westlands or ending a long day of corporate meetings, grab a drink at our rooftop bar and let happy hour begin! Enjoy two complimentary cocktails.",
    category: "Dining",
  },
  {
    image: "/hotel_images/serena nairobi.jpg",
    property: "Nairobi Serena Hotel",
    package: "Rift Valley Road Trip Rate",
    body: "Get 15% Off. Take a break from the highway and head into the green heart of Nairobi for a premium city getaway.",
    category: "City Breaks",
  },
];

const categories = [
  "All Deal Categories",
  "City Breaks",
  "Business",
  "Staycation",
  "Romance",
  "Dining",
  "Family",
];

const perPageOptions = [8, 16, 24];

export default function HotelOffersDeals() {
  const [category, setCategory] = useState(categories[0]);
  const [keyword, setKeyword] = useState("");
  const [perPage, setPerPage] = useState(24);
  const [page, setPage] = useState(1);

  const catalogTotal = 1196;
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return deals.filter((deal) => {
      const catOk =
        category === "All Deal Categories" || deal.category === category;
      const keyOk =
        !q ||
        deal.property.toLowerCase().includes(q) ||
        deal.package.toLowerCase().includes(q) ||
        deal.body.toLowerCase().includes(q);
      return catOk && keyOk;
    });
  }, [category, keyword]);

  const isFiltered =
    category !== "All Deal Categories" || keyword.trim().length > 0;
  const total = isFiltered ? filtered.length : catalogTotal;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * perPage;
  const pageDeals = isFiltered
    ? filtered.slice(start, start + perPage)
    : filtered;
  const resultFrom = total === 0 ? 0 : start + 1;
  const resultTo = Math.min(start + perPage, total);

  const pageNumbers = Array.from(
    { length: Math.min(7, totalPages) },
    (_, i) => i + 1,
  );

  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-2xl lg:text-3xl">
          Additional Deals &amp; Promotions
        </h2>

        <div className="mb-10 grid grid-cols-1 gap-5 sm:mb-12 sm:grid-cols-3 sm:gap-6">
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wide text-[#00aee6] sm:text-[11px]">
              Search by Category
            </span>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="h-11 w-full border border-[#00aee6]/40 bg-white px-3 text-sm text-ink outline-none focus:border-[#00aee6]"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wide text-[#00aee6] sm:text-[11px]">
              Search by Keyword
            </span>
            <span className="relative block">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00aee6]" />
              <input
                type="search"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setPage(1);
                }}
                placeholder="Search here..."
                className="h-11 w-full border border-[#00aee6]/40 bg-white py-2 pl-10 pr-3 text-sm text-ink outline-none placeholder:text-ink/40 focus:border-[#00aee6]"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wide text-[#00aee6] sm:text-[11px]">
              Results Per Page
            </span>
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="h-11 w-full border border-[#00aee6]/40 bg-white px-3 text-sm text-ink outline-none focus:border-[#00aee6]"
            >
              {perPageOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-14">
          {pageDeals.map((deal) => (
            <li key={`${deal.property}-${deal.package}`}>
              <article className="flex h-full flex-col">
                <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden sm:mb-4">
                  <Image
                    src={deal.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <Link
                  href="#"
                  className="mb-2 inline-flex w-fit items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:text-[11px]"
                >
                  {deal.property}
                  <span aria-hidden>›</span>
                </Link>
                <h3 className="mb-2 text-sm font-extrabold uppercase leading-snug tracking-wide text-[#00aee6] sm:text-[15px]">
                  {deal.package}
                </h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-ink/70 sm:text-[13px] sm:leading-5">
                  {deal.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto flex h-10 items-center justify-end gap-2 bg-[#00aee6] px-4 text-[10px] font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-90 sm:text-[11px]"
                >
                  Read More
                  <span aria-hidden>›</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-2.5 sm:mt-12">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-xs">
            Results {resultFrom} - {resultTo} of {total}
          </p>

          <nav aria-label="Pagination" className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#97d4f3] text-[#1a1a1a] transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              <FiChevronLeft className="h-4 w-4" strokeWidth={2.5} />
            </button>
            {pageNumbers.map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Page ${n}`}
                aria-current={n === currentPage ? "page" : undefined}
                onClick={() => setPage(n)}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white transition-opacity hover:opacity-90 ${
                  n === currentPage ? "bg-[#de2f4d]" : "bg-[#00aee6]"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#97d4f3] text-[#1a1a1a] transition-opacity hover:opacity-80 disabled:opacity-40"
            >
              <FiChevronRight className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
