import Image from "next/image";
import Link from "next/link";

type BannerProps = {
  image: string;
  alt: string;
  title: string;
  body: string;
  cta: string;
  side: "left" | "right";
  objectPosition?: string;
};

function Banner({
  image,
  alt,
  title,
  body,
  cta,
  side,
  objectPosition = "object-center",
}: BannerProps) {
  const cardSide = side === "left" ? "left-0" : "right-0";

  return (
    <div className="relative aspect-[3/1] min-h-[180px] w-full overflow-hidden sm:min-h-[220px] lg:min-h-[260px]">
      <Image
        src={image}
        alt={alt}
        fill
        className={`object-cover ${objectPosition}`}
        sizes="100vw"
      />
      <div
        className={`absolute inset-y-0 ${cardSide} flex w-[48%] flex-col justify-center bg-magenta/85 p-5 text-white backdrop-blur-[2px] sm:w-[42%] sm:p-6 lg:w-[38%] lg:px-8 lg:py-7`}
      >
        <h2 className="mb-3 text-base font-extrabold uppercase leading-tight tracking-wide sm:text-lg lg:text-xl">
          {title}
        </h2>
        <p className="mb-5 text-xs leading-relaxed text-white/95 sm:mb-6 sm:text-sm">
          {body}
        </p>
        <Link
          href="#"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-opacity hover:opacity-80 sm:text-xs"
        >
          {cta}
          <span aria-hidden>▶</span>
        </Link>
      </div>
    </div>
  );
}

export default function PassportGuides() {
  return (
    <section className="bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 sm:gap-4">
        <Banner
          image="/K.jpg"
          alt="Crowd walking through a Kenyan street"
          title="Kenya Insider Passport"
          body="The Kenya Insider Passport is your chance to explore beyond the stadium and into the heart of our country to uncover the best of Kenya with exclusive offers and discounts."
          cta="Download Your Free Passport"
          side="left"
          objectPosition="object-[center_40%]"
        />
        <Banner
          image="/K5.jpg"
          alt="Friends with the Karibu Kenya visitor guide"
          title="Official Visitor Guide"
          body="If your idea of Kenya is all wildlife and safari, we invite you to experience a country that defies expectations."
          cta="Download Your Free Guide"
          side="right"
          objectPosition="object-[center_35%]"
        />
      </div>
    </section>
  );
}
