import Image from "next/image";
import Link from "next/link";

const galleries = [
  {
    title: "Circle Art Gallery",
    body: "Experience art like never before at Circle Art Gallery Lavington. We craft immersive, experiential exhibitions that fuse high-end lifestyle with boundary-pushing art, showcasing the work of global...",
    cta: "Push the Boundaries of Art",
    image: "/plan_images/Dallas-Museum-of-Art-Gallery-Exhibit.jpg",
  },
  {
    title: "Ardhi Gallery",
    body: "Bridging the physical and digital art worlds, Ardhi Gallery Nairobi serves as a global contemporary art platform. It acts as an exclusive gateway for private collectors looking to discover and invest in a curated...",
    cta: "Representing What Matters",
    image: "/explore_images/Art-Park-Trinity-Groves-Outdoor-Space.avif",
  },
  {
    title: "Sanaa Gallery Two Rivers",
    body: "Located within Two Rivers Mall, Sanaa Gallery Nairobi is a premier commercial retail art space dedicated to authentic and accessible African painting. The gallery curates an inspiring selection of works by both...",
    cta: "Immerse Yourself",
    image: "/explore_images/Fair-Park-Tenor-Statue-Esplanade.avif",
  },
];

export default function WordCloud() {
  return (
    <section className="bg-white px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16 xl:px-24">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-gallery-heading sm:mb-10 sm:text-2xl lg:mb-12 lg:text-3xl">
          Featured Galleries of the Month
        </h2>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {galleries.map((gallery) => (
            <article key={gallery.title} className="mx-auto flex w-full max-w-[300px] flex-col sm:mx-0 sm:max-w-none">
              <div className="relative mb-4 aspect-[16/10] overflow-hidden">
                <Image
                  src={gallery.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 280px"
                />
              </div>
              <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-sky sm:text-base">
                {gallery.title}
              </h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-sky">
                {gallery.body}
              </p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-sky transition-opacity hover:opacity-70"
              >
                {gallery.cta}
                <span aria-hidden>▶</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
