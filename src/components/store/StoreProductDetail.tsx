"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { StoreProduct } from "@/lib/store-products";
import { getProduct } from "@/lib/store-products";

export default function StoreProductDetail({
  product,
}: {
  product: StoreProduct;
}) {
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [qty, setQty] = useState(1);
  const related = product.relatedSlug
    ? getProduct(product.relatedSlug)
    : undefined;

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      {/* Left: details + related */}
      <div className="flex flex-col">
        <div className="bg-[#177fa7] px-6 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-[10px] uppercase tracking-wide text-white/85 sm:mb-6 sm:text-[11px]"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/store" className="hover:underline">
                  Catalog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                {product.title}
              </li>
            </ol>
          </nav>

          <h1 className="mb-2 text-2xl font-extrabold leading-tight tracking-wide sm:text-3xl lg:text-[2rem]">
            {product.title}
          </h1>
          <p className="mb-6 text-xl font-bold sm:mb-8 sm:text-2xl">
            {product.price}
          </p>

          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide">
            Color
          </label>
          <select
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="mb-4 h-10 w-full max-w-md border border-white/30 bg-white px-3 text-sm text-ink outline-none"
          >
            {product.colors.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide">
            Size
          </label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="mb-5 h-10 w-full max-w-md border border-white/30 bg-white px-3 text-sm text-ink outline-none"
          >
            {product.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <div className="mb-8 flex max-w-md items-stretch gap-2">
            <label className="sr-only" htmlFor="qty">
              Quantity
            </label>
            <input
              id="qty"
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="h-11 w-14 border border-white/30 bg-white px-2 text-center text-sm text-ink outline-none"
            />
            <button
              type="button"
              className="h-11 flex-1 bg-[#fbdf39] px-4 text-xs font-extrabold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 sm:text-sm"
            >
              Add to Cart
            </button>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-white/95 sm:text-[15px] sm:leading-7">
            {product.description.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>

        {related ? (
          <div className="bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
            <h2 className="mb-4 text-sm font-bold text-[#00aee6] sm:text-base">
              You may also like:
            </h2>
            <Link
              href={`/store/${related.slug}`}
              className="group inline-flex max-w-[160px] flex-col"
            >
              <div className="relative mb-3 aspect-square w-full overflow-hidden bg-white">
                <Image
                  src={related.catalogImage}
                  alt=""
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  sizes="160px"
                />
              </div>
              <p className="text-[11px] font-bold uppercase leading-snug tracking-wide text-[#00aee6]">
                {related.title}
              </p>
              <p className="mt-1 text-sm font-bold text-[#00aee6]">
                {related.price}
              </p>
            </Link>
          </div>
        ) : null}
      </div>

      {/* Right: product images */}
      <div className="flex flex-col gap-8 bg-white px-6 py-8 sm:gap-10 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        {product.images.map((src) => (
          <div
            key={src}
            className="relative aspect-[4/5] w-full overflow-hidden bg-white"
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={src === product.images[0]}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
