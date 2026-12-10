import Link from "next/link";

export default function MeetBookCta() {
  return (
    <section
      id="submit-rfp"
      className="scroll-mt-24 bg-[#00aee6] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-16 lg:py-14"
    >
      <div className="mx-auto max-w-[48rem] text-center">
        <h2 className="mb-3 text-lg font-extrabold uppercase leading-snug tracking-wide sm:mb-3.5 sm:text-xl lg:text-[1.65rem]">
          Book Your Meeting with Magical Kenya
        </h2>
        <p className="mb-5 text-[13px] font-semibold uppercase leading-snug tracking-wide text-white sm:mb-6 sm:text-sm sm:leading-6 lg:text-[15px] lg:leading-6">
          Thanks for considering Kenya for your meeting or event! We cannot wait
          to help you book the perfect venue for your next corporate summit or
          international convention.
        </p>
        <Link
          href="#submit-rfp"
          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-xs"
        >
          Submit RFP
          <span aria-hidden>▶</span>
        </Link>
      </div>
    </section>
  );
}
