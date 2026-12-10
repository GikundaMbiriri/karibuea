import Image from "next/image";
import Link from "next/link";

const rowOne = [
  { src: "/K11.jpg", flex: "flex-[1.4]" },
  { src: "/K12.jpg", flex: "flex-[1]" },
  { src: "/K15.jpg", flex: "flex-[1.2]" },
  { src: "/K17.jpg", flex: "flex-[0.9]" },
  { src: "/K21.jpg", flex: "flex-[1.3]" },
  { src: "/K25.jpg", flex: "flex-[1]" },
];

const rowTwo = [
  { src: "/K26.jpg", flex: "flex-[1]" },
  { src: "/K27.jpg", flex: "flex-[1.35]" },
  { src: "/K3.jpg", flex: "flex-[1.1]" },
  { src: "/K35.jpg", flex: "flex-[0.95]" },
  { src: "/K4.jpg", flex: "flex-[1.25]" },
  { src: "/K7.jpg", flex: "flex-[1.15]" },
];

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="1.75"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
    </svg>
  );
}

function Shot({ src, flex }: { src: string; flex: string }) {
  return (
    <Link
      href="#"
      className={`group relative h-28 overflow-hidden sm:h-36 md:h-40 lg:h-44 ${flex}`}
    >
      <Image
        src={src}
        alt=""
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="20vw"
      />
      <span className="absolute left-2 top-2 opacity-90 drop-shadow sm:left-2.5 sm:top-2.5">
        <InstagramIcon />
      </span>
    </Link>
  );
}

export default function InstagramFeed() {
  return (
    <section className="w-full bg-[#111] py-3 sm:py-4">
      <div className="flex w-full gap-1.5 px-0 sm:gap-2">
        {rowOne.map((shot) => (
          <Shot key={shot.src} src={shot.src} flex={shot.flex} />
        ))}
      </div>
      <div className="mt-1.5 flex w-full gap-1.5 sm:mt-2 sm:gap-2">
        {rowTwo.map((shot) => (
          <Shot key={shot.src} src={shot.src} flex={shot.flex} />
        ))}
      </div>
    </section>
  );
}
