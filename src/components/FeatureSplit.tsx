import Image from "next/image";
import Link from "next/link";

type Props = {
  image: string;
  alt: string;
  title: string;
  body: string;
  href?: string;
  /** Image on the left (default) or right */
  imageSide?: "left" | "right";
  tone?: "teal" | "magenta";
};

export default function FeatureSplit({
  image,
  alt,
  title,
  body,
  href = "#",
  imageSide = "left",
  tone = "teal",
}: Props) {
  const bg = tone === "teal" ? "bg-teal" : "bg-magenta";
  const imageFirst = imageSide === "left";

  return (
    <section className="px-4 py-3 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden md:grid-cols-2">
        <div
          className={`relative aspect-square md:aspect-auto md:min-h-[420px] ${
            imageFirst ? "order-1" : "order-1 md:order-2"
          }`}
        >
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div
          className={`${bg} flex flex-col justify-center p-8 text-white sm:p-12 md:p-14 ${
            imageFirst ? "order-2" : "order-2 md:order-1"
          }`}
        >
          <h2 className="mb-4 text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
            {title}
          </h2>
          <p className="mb-6 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
            {body}
          </p>
          <Link
            href={href}
            className="text-xs font-bold uppercase tracking-widest underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
