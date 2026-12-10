import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#clubs", label: "Clubs" },
  { href: "#speakeasies", label: "Speakeasies" },
  { href: "#comedy", label: "Comedy" },
  { href: "#late-night", label: "Late Night Food & Drink" },
];

export default function NightlifeHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/night_life/Tatsu32-4-4-25-edit-1440x1058-066fee4.jpeg"
          alt=""
          fill
          priority
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent"
          aria-hidden
        />

        <div className="absolute inset-0 flex items-center px-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1400px]">
            <h1 className="max-w-[12ch] text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold uppercase leading-[0.95] tracking-wide text-white">
              Discover Kenya Nightlife
            </h1>
          </div>
        </div>
      </div>

      <nav aria-label="Nightlife categories" className="w-full bg-[#00aee6]">
        <div className="mx-auto max-w-[1400px] px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <ul className="flex w-fit max-w-full items-center gap-x-8 overflow-x-auto sm:gap-x-10 lg:gap-x-14">
            {categoryLinks.map((link) => (
              <li key={link.label} className="shrink-0">
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-[11px] font-medium tracking-wide text-white transition-opacity hover:opacity-80 sm:text-xs lg:text-[13px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
