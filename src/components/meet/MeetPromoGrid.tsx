import Image from "next/image";
import Link from "next/link";

const leftTiles = [
  {
    image: "/food_images/Beach Photo.jpg",
    title: "Why Meet in Kenya",
    href: "#why-kenya",
  },
  {
    image: "/meet_images/Entertainment.jpeg",
    title: "Promoting Your Event",
    href: "#",
  },
];

export default function MeetPromoGrid() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white">
      <div className="relative w-full">
        {/* Full-bleed flush grid: stacked left + tall right */}
        <div className="relative grid w-full grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col">
            {leftTiles.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group relative min-h-[220px] flex-1 overflow-hidden sm:min-h-[260px] lg:min-h-[300px]"
              >
                <Image
                  src={tile.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/30" aria-hidden />
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                  <h3 className="text-lg font-extrabold uppercase tracking-wide text-white drop-shadow-md sm:text-xl lg:text-2xl">
                    {tile.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="#contact"
            className="group relative min-h-[440px] overflow-hidden sm:min-h-[520px] lg:min-h-full"
          >
            <Image
              src="/meet_images/3137857072727942014.png"
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/35" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 flex h-1/2 items-center justify-center px-6 text-center">
              <h3 className="text-lg font-extrabold uppercase leading-tight tracking-wide text-white drop-shadow-md sm:text-xl lg:text-2xl">
                Contact Sales
                <br />
                &amp; Services
              </h3>
            </div>
          </Link>

          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <CenterMark />
          </div>
        </div>

        <div className="h-1.5 w-full bg-magenta" aria-hidden />
      </div>
    </section>
  );
}

function CenterMark() {
  return (
    <svg
      viewBox="0 0 70 96"
      className="h-20 w-16 drop-shadow-lg sm:h-24 sm:w-[5.5rem] lg:h-28 lg:w-24"
      aria-hidden
    >
      <path fill="#b00058" d="M0 0h58L32 48l26 48H0V0z" />
      <path fill="#6e003a" d="M58 0L32 48l26 48V0z" opacity="0.45" />
      <path
        fill="#6e003a"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
        transform="translate(-2.2 -2.2)"
      />
      <path
        fill="#fff"
        d="M24 35.5l3.4 10.3h10.8l-8.7 6.3 3.3 10.3-8.8-6.4-8.8 6.4 3.3-10.3-8.7-6.3h10.8L24 35.5z"
      />
    </svg>
  );
}
