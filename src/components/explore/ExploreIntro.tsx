import Link from "next/link";

const tags = [
  "Neighborhoods",
  "Culture",
  "Family",
  "Adult Freedom",
  "Budget Friendly",
  "Luxury",
  "Accessible Travel",
  "Sustainable Travel",
  "History",
];

export default function ExploreIntro() {
  return (
    <section className="bg-white px-8 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20 xl:px-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="pl-8 sm:pl-12 lg:pl-16 xl:pl-[8.5%]">
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex items-center gap-1.5 text-xs text-[#00aee6] sm:text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-[#00aee6]/70">
                &gt;
              </li>
              <li aria-current="page">Explore</li>
            </ol>
          </nav>

          <h2 className="mb-3 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-4 sm:text-4xl lg:text-[2.75rem]">
            Explore Kenya
          </h2>

          <p className="mb-5 max-w-[36rem] text-sm leading-relaxed text-[#00aee6] sm:mb-6 sm:text-base lg:max-w-[42rem] lg:text-[1.05rem] lg:leading-7">
            Pack your curiosity when you wander these larger-than-life streets.
            Because in Kenya you&apos;ll discover plenty of art, culture and
            creativity that just make you say, &ldquo;Whoa.&rdquo;
          </p>

          <Link
            href="#top-explore"
            className="mb-12 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:mb-14 sm:text-sm lg:mb-16"
          >
            Top Things to Explore
            <span aria-hidden>▶</span>
          </Link>

          <ul className="flex max-w-[44rem] flex-wrap gap-x-5 gap-y-3 sm:gap-x-6 sm:gap-y-3.5">
            {tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`#${tag.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[11px] font-bold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:text-xs"
                >
                  [{tag}]
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
