import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubmitEventHero from "@/components/events/SubmitEventHero";
import SubmitEventForm from "@/components/events/SubmitEventForm";
import EventsExploreKenya from "@/components/events/EventsExploreKenya";

export const metadata: Metadata = {
  title: "Submit Your Event — Karibu",
  description:
    "Submit your event to the Karibu AFCON experience platform. Listings are reviewed within 72 business hours.",
};

export default function SubmitEventPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <SubmitEventHero />

        <div className="mx-auto max-w-[860px] px-6 py-10 sm:px-8 sm:py-12 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#00aee6] sm:text-sm">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-70">
                  Home
                </Link>
              </li>
              <li aria-hidden>»</li>
              <li>
                <Link
                  href="/events"
                  className="transition-opacity hover:opacity-70"
                >
                  Events
                </Link>
              </li>
              <li aria-hidden>»</li>
              <li aria-current="page">Submit Your Event</li>
            </ol>
          </nav>

          <h1 className="mb-4 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:text-4xl lg:text-[2.75rem]">
            Submit Your Event
          </h1>

          <p className="mb-8 text-sm leading-relaxed text-[#00aee6] sm:mb-10 sm:text-base">
            Want to list your event on the Karibu AFCON experience platform?
            We&apos;d love to help! Submit your next event here.
          </p>

          <div className="mb-10 space-y-4 text-sm leading-relaxed text-[#00aee6] sm:mb-12 sm:text-[15px] sm:leading-7">
            <h2 className="text-base font-extrabold sm:text-lg">
              Thanks for stopping by!
            </h2>
            <p>
              Events are usually approved within 72 business hours. Please note
              that Karibu Kenya staff use the following criteria for inclusion:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Event must take place within East Africa, or otherwise approved
                by Karibu Kenya or Kenya Tourism Board.
              </li>
              <li>
                Events should be of interest to the traveling public, AFCON
                visitors &amp; fans and open to the general public.
              </li>
              <li>The event is not overtly commercial.</li>
            </ul>
            <p>
              If you have any questions, please contact{" "}
              <a
                href="mailto:events@karibuonline.com"
                className="font-semibold underline underline-offset-2 transition-opacity hover:opacity-70"
              >
                events@karibuonline.com
              </a>
              .
            </p>
          </div>

          <SubmitEventForm />
        </div>

        <EventsExploreKenya />
      </main>
      <Footer />
    </>
  );
}
