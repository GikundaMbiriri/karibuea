import Link from "next/link";

const faqs = [
  {
    q: "Where is Kenya located?",
    a: "Kenya is located in East Africa, straddling the equator and bordering the Indian Ocean. It is known globally as the ultimate safari destination and a vibrant economic powerhouse in the region.",
  },
  {
    q: "What's the weather like?",
    a: "The weather in Kenya is predictably pleasant year-round due to its tropical climate and diverse topography! Instead of traditional seasons, Kenya has dry seasons (January to March and July to October) which offer warm days and cool nights—perfect for safaris. The rainy seasons (April to June, and November to December) bring lush green landscapes and fewer crowds.",
  },
  {
    q: "How do I get to Kenya?",
    a: "Thanks to its strategic position as the gateway to East Africa, getting to Kenya is easy! We have four international airports, led by Jomo Kenyatta International Airport (JKIA) in Nairobi, offering direct flights from major global hubs across Europe, the Middle East, the US, and Asia.",
  },
  {
    q: "Do I need a car to get around Kenya?",
    a: "While you can easily hire taxis or use rideshare apps like Uber in the cities, you don't necessarily need a private car. You can experience the famous Matatu (minibus) culture for local commuting, or board the modern Standard Gauge Railway (SGR) train to travel seamlessly between Nairobi and the Kenya Coast. For safari destinations, chauffeured 4x4 safari vehicles or domestic flights are the best options.",
  },
  {
    q: "What is Kenya famous for?",
    a: "Kenya is famous for its world-class wildlife safaris, long-distance athletes, the Great Rift Valley, and warm Karibu hospitality. From the Maasai Mara's Great Migration to pristine Indian Ocean beaches and Nairobi's thriving creative scene, Magical Kenya leaves a lasting impression.",
  },
  {
    q: "What should I see and do in Kenya?",
    a: "See the Big Five on safari, wander Nairobi National Park on the edge of the capital, explore Fort Jesus and Swahili culture on the Coast, hike or balloon over the Mara, and soak up lakeside sunsets in Nyanza. Mix wildlife, culture, food, and nightlife for an itinerary that's uniquely Kenya.",
  },
  {
    q: "What sort of events does Kenya host?",
    a: "The big ones include the thrilling WRC Safari Rally in the Rift Valley, the vibrant Lamu Cultural Festival on the coast, and various music and art festivals like Beneath the Baobabs. Of course, our local athletics meets and rugby tournaments (like the Safari Sevens) draw huge crowds every year!",
  },
  {
    q: "What kind of food is there in Kenya?",
    a: "Taste the unique fusion of flavors in Kenya, influenced by African, Indian, and Arab cultures. Sample local mainstays like Nyama Choma (roasted meat) with Ugali, fresh seafood cooked in coconut cream (Samaki wa Kupaka) on the Coast, and traditional lake fish in Nyanza. You will also find an incredible array of high-end international restaurants in Nairobi.",
  },
  {
    q: "Are Kenyan cities walkable?",
    a: "Parts of them are! You can easily explore Nairobi's central business district, historical areas of Mombasa Old Town, or the quiet streets of Kisumu on foot. For a truly unique experience, you can take a walking safari in select conservation parks or tour cultural hubs via a Bodaboda (motorcycle taxi).",
  },
  {
    q: "What can I do in Kenya for free?",
    a: "There's plenty to do when you're on a budget! You can picnic in Nairobi's Uhuru Park, hike through sections of the Karura Forest, watch local fishermen bring in their catch at the lakeside in Nyanza, or walk along the public beaches of the Indian Ocean without spending a shilling.",
  },
  {
    q: "Is Kenya a good country for a solo trip?",
    a: "Absolutely. Our world-renowned Kenyan hospitality (Karibu spirit) will welcome you right in and make you feel at home. It has an established tourist track and a massive expat community, making it easy to join group safaris, stay in social hostels, and meet fellow travelers.",
  },
  {
    q: "Where is the best place to stay in Kenya?",
    a: "It depends on your vibe. For business or transit, stay in Nairobi's central or upscale neighborhoods like Westlands. For a relaxing holiday, choose a beachfront resort in Diani or Watamu on the Coast. For nature lovers, booking an eco-lodge in the Maasai Mara or a lakeside resort in Nyanza provides the ultimate escape.",
  },
  {
    q: "What are the best regions to visit in Kenya?",
    a: "You can't visit Kenya without spending time in Nairobi, our green city in the sun, to see the world's only national park inside a capital city. The Kenya Coast (Mombasa, Diani, Malindi) is a historic bedrock of Swahili culture, marine life, and pristine beaches. Don't skip Nyanza and the Western Circuit for a distinctively local vibe, stunning sunsets over Lake Victoria, and rich cultural traditions.",
  },
];

export default function PlanFaq() {
  return (
    <section
      id="kenya-faq"
      className="scroll-mt-24 bg-white px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-[720px]">
        <h2 className="mb-4 text-2xl font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-5 sm:text-3xl lg:text-[2.5rem]">
          FAQs About Kenya
        </h2>

        <p className="mb-6 text-sm leading-relaxed text-[#00aee6] sm:mb-7 sm:text-base lg:leading-7">
          Contrary to popular belief, we&apos;re not just about safari vehicles
          and running champions.{" "}
          <strong className="font-extrabold">Kenya</strong> is an emerging
          global destination boasting{" "}
          <strong className="font-extrabold">
            dynamic regions of cultural cravings
          </strong>
          , including a thriving contemporary art scene and the world&apos;s
          only capital city with a full-fledged national park in its backyard. In
          Kenya, we&apos;re doing things bigger, bolder, and with a warmth and
          swagger you won&apos;t find anywhere else.
        </p>

        <Link
          href="#"
          className="mb-12 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-[#00aee6] transition-opacity hover:opacity-70 sm:mb-14 sm:text-sm lg:mb-16"
        >
          More Fun Facts
          <span aria-hidden>▶</span>
        </Link>

        <div className="space-y-8 sm:space-y-10 lg:space-y-12">
          {faqs.map((item) => (
            <div key={item.q}>
              <h3 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-[#00aee6] sm:mb-2.5 sm:text-base lg:text-[1.05rem]">
                {item.q}
              </h3>
              <p className="text-sm leading-relaxed text-[#00aee6] sm:text-[15px] sm:leading-7">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
