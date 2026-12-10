import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreSidebar from "@/components/store/StoreSidebar";
import StoreFooter from "@/components/store/StoreFooter";
import StoreProductDetail from "@/components/store/StoreProductDetail";
import { getProduct, storeProducts } from "@/lib/store-products";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return storeProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product — Karibu Swag Shop" };
  return {
    title: `${product.title} — Karibu Swag Shop`,
    description: product.description[0],
  };
}

export default async function StoreProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="flex min-h-screen bg-white">
      <StoreSidebar />
      <div className="ml-[200px] flex min-h-screen flex-1 flex-col sm:ml-[220px] lg:ml-[240px]">
        <StoreProductDetail product={product} />
        <StoreFooter />
      </div>
    </div>
  );
}
