import Image from "next/image";
import Link from "next/link";

const categoryLinks = [
  { href: "#asian", label: "Asian Food" },
  { href: "#steakhouses", label: "Steakhouses" },
  { href: "#swahili", label: "Swahili" },
  { href: "#bars", label: "Bars & Pubs" },
  { href: "#best-20", label: "The Best 20 Restaurants" },
  { href: "#seafood", label: "Seafood" },
  { href: "#desserts", label: "Desserts" },
];

export default function FoodDrinkHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden sm:h-[78vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[620px]">
        <Image
          src="/food_images/Picnic-with-Giraffes-2.webp"
          alt=""
          fill
          priority
          className="object-cover object-bottom"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
          aria-hidden
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="mx-auto max-w-[1400px]">
            <h1 className="text-[clamp(2.75rem,8vw,5.75rem)] font-extrabold uppercase leading-[0.95] tracking-wide text-white">
              On the Menu
            </h1>
          </div>
        </div>
      </div>

      <nav aria-label="Food & drink categories" className="w-full bg-[#00aee6]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 overflow-x-auto px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <ul className="flex items-center gap-x-4 sm:gap-x-5 lg:gap-x-7">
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
          <Link
            href="#submit"
            className="shrink-0 whitespace-nowrap text-[11px] font-extrabold tracking-wide text-white underline underline-offset-4 transition-opacity hover:opacity-80 sm:text-xs lg:text-[13px]"
          >
            Submit Your Bar or Restaurant
          </Link>
        </div>
      </nav>
    </section>
  );
}
