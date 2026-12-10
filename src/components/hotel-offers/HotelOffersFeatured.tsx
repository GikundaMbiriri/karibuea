import Image from "next/image";
import Link from "next/link";

const offers = [
  {
    image: "/hotel_images/daldh-kingexecutive-suite-9179-hor-clsc.jpeg",
    offer: "VIP (Very Important Pet) Retreat",
    hotel: "Sankara Nairobi",
    body: "Enjoy premium pet-friendly accommodations featuring a curated welcome gift bag, a plush dog bed and dedicated feeding bowls ready in your room upon arrival.",
  },
  {
    image: "/hotel_images/stanley-room-gallery-1.jpg",
    offer: "Park and Play in the Heart of Nairobi",
    hotel: "Sarova Stanley Nairobi",
    body: "Stay, park, and explore with ease in the Nairobi Central Business District. Package includes complimentary secure parking and a guaranteed late checkout until 12:00 PM.",
  },
  {
    image: "/hotel_images/Kempinski.jpeg",
    offer: "Luxury Bed & Breakfast",
    hotel: "Villa Rosa Kempinski",
    body: "Our Luxury Bed and Breakfast package includes premium overnight accommodations and a lavish daily breakfast buffet for two, ensuring a relaxed start to your Nairobi stay.",
  },
  {
    image: "/hotel_images/Tribe.jpeg",
    offer: "Treat Your Four-Legged Friends",
    hotel: "Tribe Hotel Nairobi",
    body: "Bring your pet along for ultimate comfort. Package includes specialized pet amenities, complimentary gourmet dog treats, and easy-to-use cleanup packs to keep tails wagging.",
  },
  {
    image: "/hotel_images/Radisson Blu.jpeg",
    offer: "Masaku Sevens Weekend",
    hotel: "Radisson Blu, Upper Hill",
    body: "Big matches, incredible stays. Base your rugby tournament weekend in Upper Hill with easy city transit, vibrant dining options, and premium fan energy. Special rates apply.",
  },
  {
    image: "/hotel_images/Windsor.jpg",
    offer: "Golf Fan Ultimate Staycation",
    hotel: "Windsor Golf Hotel & Country Club",
    body: "Perfect your swing on our championship course. Package includes a private 60-minute session with a pro coach, plus a KES 6,500 food and beverage credit.",
  },
  {
    image: "/hotel_images/medina.jpeg",
    offer: "Beachside Recovery Retreat",
    hotel: "Medina Palms Watamu",
    body: "Recharge by the ocean with your choice of a rejuvenating full-body massage or mineral scrub, exclusive poolside luxury lounge access, and a late afternoon checkout.",
  },
  {
    image: "/hotel_images/Acacia-Premier-Kisumu-11.jpg",
    offer: "Start your day with breakfast for two, on us!",
    hotel: "Acacia Premier Hotel Kisumu",
    body: "Kick start your lake-view mornings with a hearty, locally sourced breakfast for two guests at the signature Café Acacia.",
  },
  {
    image: "/hotel_images/Pool.jpeg",
    offer: "Luxury Kids Adventure",
    hotel: "Fairmont The Norfolk",
    body: "This family offer includes a KES 25,000 hotel credit, a custom safari plush toy amenity, an exciting in-room indoor camping experience for kids, and complimentary valet parking.",
  },
  {
    image: "/hotel_images/Serena Beach.jpg",
    offer: "Coastal Heritage Spotlight Package",
    hotel: "Serena Beach Resort & Spa Mombasa",
    body: "Immerse yourself in coastal culture with a vintage Mombasa Old Town postcard set, two complimentary classic Swahili-infused cocktails at our dhow bar, and a selection of local halwa delicacies.",
  },
  {
    image: "/hotel_images/swahili.jpeg",
    offer: "Escape and Save",
    hotel: "Swahili Beach Resort Diani",
    body: "Enjoy up to 15% off when you stay 7 or more nights along the pristine white sands of Diani. Your coastal holiday will be one to remember.",
  },
  {
    image: "/hotel_images/sirikwa.jpg",
    offer: "Rift Valley Road Trip Rate",
    hotel: "Sirikwa Hotel Eldoret",
    body: "Get 15% Off. Take a scenic drive up the Rift Valley and head to Eldoret for a refreshing high-altitude getaway.",
  },
];

const rows = [offers.slice(0, 4), offers.slice(4, 8), offers.slice(8, 12)];

export default function HotelOffersFeatured() {
  return (
    <section className="bg-white pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
        <h2 className="mb-8 text-xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-10 sm:text-2xl lg:text-3xl">
          Featured Offers
        </h2>
      </div>

      <div className="space-y-14 sm:space-y-16 lg:space-y-20">
        {rows.map((cards, i) => (
          <OfferRow key={i} cards={cards} />
        ))}
      </div>
    </section>
  );
}

function OfferRow({ cards }: { cards: typeof offers }) {
  return (
    <div className="relative">
      {/*
        Continuous full-bleed cyan band from mid-image down.
        Images sit half on white / half on blue; gutters stay blue.
      */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[5.25rem] bg-[#00aee6] sm:top-[6rem] lg:top-[6.75rem]"
          aria-hidden
        />

        <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-x-5 gap-y-10 px-6 pb-10 sm:grid-cols-2 sm:gap-x-4 sm:px-10 sm:pb-12 lg:grid-cols-4 lg:gap-x-5 lg:px-16 lg:pb-14">
          {cards.map((card) => (
            <article key={card.hotel} className="flex flex-col">
              <div className="relative mb-4 aspect-[4/3] w-full shrink-0 overflow-hidden sm:mb-5">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-0.5 text-white">
                <h3 className="mb-2 font-display text-base italic leading-snug sm:text-[17px]">
                  {card.offer}
                </h3>
                <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wide sm:text-xs">
                  {card.hotel}
                </p>
                <p className="mb-5 flex-1 text-xs leading-relaxed text-white/95 sm:text-[13px] sm:leading-5">
                  {card.body}
                </p>
                <Link
                  href="#"
                  className="mt-auto inline-flex w-fit items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide transition-opacity hover:opacity-80 sm:text-[11px]"
                >
                  Book Now
                  <span aria-hidden>▶</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
