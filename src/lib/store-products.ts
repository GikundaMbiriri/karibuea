export type StoreProduct = {
  slug: string;
  title: string;
  price: string;
  category: string;
  catalogImage: string;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string[];
  relatedSlug?: string;
};

export const storeProducts: StoreProduct[] = [
  {
    slug: "womens-front-runner-insulated-vest",
    title: "Women's Front Runner Insulated Vest",
    price: "$95.00",
    category: "Apparel",
    catalogImage: "/store_images/Womens-Front-Runner-Insulated-Vest.png",
    images: [
      "/store_images/Womens-Front-Runner-Insulated-Vest.png",
      "/store_images/image_480b8d22.jpg",
    ],
    colors: ["Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: [
      "Stay warm without the bulk in the Women's Front Runner Insulated Vest — quilted, windproof insulation made for cool mornings, game days, and travel days across Kenya.",
      "Features a full-length front zipper, zippered hand pockets, a secure chest pocket, and the Karibu mark on the left chest.",
      "Layer it over tees or long sleeves and keep moving.",
    ],
    relatedSlug: "mens-front-runner-insulated-vest",
  },
  {
    slug: "mens-front-runner-insulated-vest",
    title: "Men's Front Runner Insulated Vest",
    price: "$95.00",
    category: "Apparel",
    catalogImage: "/store_images/Mens-Front-Runner-Insulated-Vest.png",
    images: [
      "/store_images/Mens-Front-Runner-Insulated-Vest.png",
      "/store_images/image_97f2d86d.jpg",
    ],
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: [
      "The Men's Front Runner Insulated Vest brings lightweight warmth with a clean Karibu finish — quilted panels, wind resistance, and easy layering for cool evenings and travel.",
      "Full-zip front, zippered hand pockets, a vertical chest pocket, and the Karibu logo on the left chest.",
    ],
    relatedSlug: "womens-front-runner-insulated-vest",
  },
  {
    slug: "karibu-modern-fit-cap",
    title: "KARIBU Modern Fit Cap",
    price: "$32.00",
    category: "Accessories",
    catalogImage: "/store_images/image_6676bed3.jpg",
    images: ["/store_images/image_6676bed3.jpg"],
    colors: ["Cream / Navy"],
    sizes: ["One Size"],
    description: [
      "Two-tone Modern Fit Cap with embroidered Karibu wordmark and a cyan cord accent.",
    ],
  },
  {
    slug: "karibu-tee-dark-heather-grey",
    title: "Karibu Tee // Dark Heather Grey",
    price: "$35.00",
    category: "Apparel",
    catalogImage: "/store_images/Karibu Tee Grey.png",
    images: ["/store_images/Karibu Tee Grey.png"],
    colors: ["Dark Heather Grey"],
    sizes: ["S", "M", "L", "XL"],
    description: ["Soft heather grey tee with navy Karibu chest branding."],
  },
  {
    slug: "karibu-tee-navy",
    title: "Karibu Tee // Navy",
    price: "$35.00",
    category: "Apparel",
    catalogImage: "/store_images/Karibu Tee - Blue.png",
    images: ["/store_images/Karibu Tee - Blue.png"],
    colors: ["Navy"],
    sizes: ["S", "M", "L", "XL"],
    description: ["Navy tee with white Karibu chest branding."],
  },
  {
    slug: "ohana-cover-ups",
    title: "Ohana Cover Ups",
    price: "$68.00",
    category: "Apparel",
    catalogImage: "/store_images/Makena-Cover-up-445x480.png",
    images: ["/store_images/Makena-Cover-up-445x480.png"],
    colors: ["Multicolor"],
    sizes: ["One Size"],
    description: ["Open-front cover up with vibrant chevron pattern."],
  },
  {
    slug: "karibu-patriotic-wristband",
    title: "Karibu Patriotic Wristband // Kenya Flag",
    price: "$18.00",
    category: "Accessories",
    catalogImage: "/store_images/Wristband4.jpg",
    images: ["/store_images/Wristband4.jpg"],
    colors: ["Kenya Flag"],
    sizes: ["One Size"],
    description: ["Beaded cuff inspired by the Kenya flag and Maasai shield."],
  },
  {
    slug: "karibu-wristband-black",
    title: "Karibu Wristband // Black",
    price: "$12.00",
    category: "Accessories",
    catalogImage: "/store_images/Wristband.jpg",
    images: ["/store_images/Wristband.jpg"],
    colors: ["Black"],
    sizes: ["One Size"],
    description: ["Black elastic band with white Karibu logo."],
  },
  {
    slug: "karibu-candle",
    title: "Karibu Candle",
    price: "$28.00",
    category: "Home",
    catalogImage: "/store_images/Karibu Candle.png",
    images: ["/store_images/Karibu Candle.png"],
    colors: ["Yellow"],
    sizes: ["One Size"],
    description: ["Karibu-branded candle for home or gifting."],
  },
];

export function getProduct(slug: string) {
  return storeProducts.find((p) => p.slug === slug);
}
