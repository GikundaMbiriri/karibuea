import Image from "next/image";
import Link from "next/link";

type Props = {
  image: string;
  title: string;
  body: string;
  href?: string;
  cta?: string;
  /** Side the text panel sits on; image fills the full band behind it */
  textSide?: "left" | "right";
  /** Panel fill — keep translucent so the photo shows through */
  panelClassName?: string;
  className?: string;
};

export default function MediaTextBand({
  image,
  title,
  body,
  href = "#",
  cta = "Learn More",
  textSide = "left",
  panelClassName = "bg-[#2d85a8]/75",
  className,
}: Props) {
  const textOnLeft = textSide === "left";

  return (
    <section
      className={`bg-white px-6 py-2 sm:px-10 sm:py-2.5 lg:px-16 ${className ?? ""}`}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative min-h-[240px] overflow-hidden sm:min-h-[280px] lg:min-h-[300px]">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1200px"
          />

          <div className="absolute inset-0 grid grid-cols-1 sm:grid-cols-12">
            <div
              className={`flex flex-col justify-center px-6 py-8 sm:col-span-5 sm:px-8 sm:py-10 lg:col-span-4 lg:px-10 lg:py-12 ${panelClassName} ${
                textOnLeft ? "sm:col-start-1" : "sm:col-start-8 lg:col-start-9"
              }`}
            >
              <h3 className="text-xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-2xl lg:text-[1.65rem]">
                {title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95 sm:text-[15px] lg:leading-7">
                {body}
              </p>
              <Link
                href={href}
                className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80 sm:text-sm"
              >
                {cta}
                <span aria-hidden>▸</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
