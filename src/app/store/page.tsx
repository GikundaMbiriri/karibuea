import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StoreSidebar from "@/components/store/StoreSidebar";
import StoreFooter from "@/components/store/StoreFooter";
import { storeProducts } from "@/lib/store-products";

export const metadata: Metadata = {
  title: "Store — Karibu Swag Shop",
  description:
    "Shop official Karibu AFCON swag — tees, vests, caps, wristbands, and more.",
};

export default function StorePage() {
  return (
    <div className="flex min-h-screen bg-white">
      <StoreSidebar />

      <div className="ml-[200px] flex min-h-screen flex-1 flex-col sm:ml-[220px] lg:ml-[240px]">
        <main className="flex-1 px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <ul className="mx-auto grid max-w-[1100px] grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
            {storeProducts.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/store/${product.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative mb-4 aspect-square w-full max-w-[280px] overflow-hidden bg-white sm:mb-5">
                    <Image
                      src={product.catalogImage}
                      alt=""
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 280px"
                    />
                  </div>
                  <h2 className="max-w-[16rem] text-xs font-medium uppercase leading-snug tracking-wide text-[#00aee6] sm:text-[13px]">
                    {product.title} //
                  </h2>
                </Link>
              </li>
            ))}
          </ul>
        </main>

        <StoreFooter />
      </div>
    </div>
  );
}
