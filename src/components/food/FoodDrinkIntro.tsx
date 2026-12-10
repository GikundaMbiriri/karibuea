import Image from "next/image";
import Link from "next/link";

const spots = [
  {
    image: "/food_images/Crown-Block-CB-Texas-Style-Hot-Seafood.jpeg",
    title: "Luxury Picnic with Giraffes",
  },
  {
    image: "/food_images/Meso-Maya-Overhead-shot-of-spread-1T8A2933-2.jpeg",
    title: "Funky Monkey Cocktail Bar & Restaurant",
  },
  {
    image: "/food_images/terry-blacks-bbq-deep-ellum-1T8A0900.jpeg",
    title: "Ali Barbour's Cave",
  },
  {
    image: "/food_images/The-Deck-and-egg-bar-interior-1-2024-TC-1-540x480.webp",
    title: "Nomad Beach Bar",
  },
  {
    image: "/food_images/oddfellows.jpeg",
    title: "Thai Chi by Sarova The Stanley",
  },
];

export default function FoodDrinkIntro() {
  return (
    <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto max-w-[1200px]">
        {/* Glovo order banner */}
        <div className="mb-12 rounded-2xl bg-[#ffc244] px-5 py-5 sm:mb-14 sm:px-8 sm:py-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="flex shrink-0 items-center gap-2">
              <GlovoLogo />
              <LocationPin />
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-3 text-xl font-extrabold text-ink sm:text-2xl">
                Order food and more
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
                <label className="sr-only" htmlFor="glovo-address">
                  Delivery address
                </label>
                <input
                  id="glovo-address"
                  type="text"
                  placeholder="What's your address?"
                  className="h-12 min-w-0 flex-1 rounded-md bg-white px-4 text-sm text-ink outline-none placeholder:text-black/45"
                />
                <button
                  type="button"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-[#00a082] px-4 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  <LocationPin className="h-4 w-4 fill-white" />
                  Use current location
                </button>
              </div>
            </div>

            <div className="flex shrink-0 gap-2 sm:flex-col">
              <StoreBadge store="apple" />
              <StoreBadge store="google" />
            </div>
          </div>
        </div>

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
            <li aria-current="page">Food &amp; Drink</li>
          </ol>
        </nav>

        <h2 className="mb-4 text-3xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-5 sm:text-4xl lg:text-[2.75rem]">
          Food &amp; Drink
        </h2>

        <div className="mb-12 max-w-[40rem] space-y-4 text-sm leading-relaxed text-[#00aee6] sm:mb-14 sm:text-base lg:mb-16 lg:leading-7">
          <p>
            Kenya&apos;s dining scene stretches from Swahili coastal kitchens to
            Nairobi rooftops, steakhouses, seafood shacks, and dessert spots
            worth the detour.
          </p>
          <p>
            Whether you&apos;re after a luxury picnic among giraffes, a night at
            a beach bar, or the city&apos;s best Thai, there&apos;s always
            something on the menu.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5 lg:gap-x-4 lg:gap-y-0">
          {spots.map((item) => (
            <Link
              key={item.title}
              href="#"
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>
              <p
                className="mb-2 text-[13px] italic leading-snug text-[#00aee6] sm:text-sm"
              >
                Sponsored by Glovo
              </p>
              <h3 className="text-[10px] font-extrabold uppercase leading-snug tracking-wide text-ink sm:text-[11px]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlovoLogo() {
  return (
    <span className="select-none text-[2rem] font-extrabold leading-none tracking-tight text-[#00a082] sm:text-[2.35rem]">
      Glovo
    </span>
  );
}

function LocationPin({ className = "h-5 w-5 fill-[#00a082]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2c-4.4 0-8 3.4-8 7.6 0 5.2 8 12.4 8 12.4s8-7.2 8-12.4C20 5.4 16.4 2 12 2zm0 10.2a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" />
    </svg>
  );
}

function StoreBadge({ store }: { store: "apple" | "google" }) {
  const isApple = store === "apple";
  return (
    <a
      href="#"
      aria-label={isApple ? "Download on the App Store" : "Get it on Google Play"}
      className="inline-flex h-11 min-w-[148px] items-center gap-2.5 rounded-lg bg-black px-3 text-white transition-opacity hover:opacity-90"
    >
      {isApple ? <AppleIcon /> : <PlayIcon />}
      <span className="flex flex-col leading-none">
        <span className="text-[9px] font-medium tracking-wide text-white/85">
          {isApple ? "Download on the" : "GET IT ON"}
        </span>
        <span className="text-[13px] font-semibold tracking-tight">
          {isApple ? "App Store" : "Google Play"}
        </span>
      </span>
    </a>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden>
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c1.1-1.5 1.5-2.9 1.5-3-.1 0-2.9-1.1-2.8-3.4zM14.6 6.5c.6-.8 1.1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.6 2.9-1.4z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      <path fill="#34A853" d="M3 20.5V3.5L14.2 12 3 20.5z" />
      <path fill="#FBBC04" d="M14.2 12 3 3.5l11.5 6.6L14.2 12z" />
      <path fill="#EA4335" d="M21.5 9.8 17.8 7.7 14.2 12l3.6 4.3 3.7-2.1c.7-.4.7-1.4 0-1.8l-0-.4z" />
      <path fill="#4285F4" d="M3 20.5 14.2 12l3.6 4.3L3 20.5z" />
    </svg>
  );
}
