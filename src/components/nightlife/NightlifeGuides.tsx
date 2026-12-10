const guides = [
  {
    title: "Cocktails with a View",
    body: "Nairobi has numerous scenic views for you to enjoy while sipping your favorite drink. Head to the Sarabi Rooftop Bar at the Sankara Hotel in Westlands. The picturesque views of the city skyline, poolside setting, and artfully themed cocktails make this the perfect upscale nightlife hotspot. Or admire a perfect view at the buzzworthy The Location Rooftop on the 13th floor of Alta Towers in Kilimani. This hotspot features an expansive upstairs patio that offers one of the best nighttime hangout spots in the city. Start with any of their delicious small plates, then try one of their inventive cocktails.",
  },
  {
    title: "Sweat It Out on the Dance Floor",
    body: "If lacing up your dancing shoes sounds like the perfect night out, there's plenty of clubs for you to show off your moves. Start at Ciel Lounge in Westlands. The sleek space turns into a high-energy dance party every weekend, and you can expect all the best Afrobeats, Amapiano, and global hits to be on repeat. Or if a massive warehouse festival environment is more your style, then head to The Alchemist on Parklands Road. This indoor-outdoor mega-venue is legendary for its electric crowd, world-class DJ sets, and a massive open dance floor where you can show off your best moves until dawn.",
  },
  {
    title: "Listen to Live Music",
    body: "From intimate acoustic sets to major headline concerts and every gig in between, Nairobi has endless opportunities to see local luminaries and music superstars. Jam to upcoming bands and acoustic musicians at Under The Radar in Kilimani, known for its lively crowd and interactive open-mic and live-band nights. Or make plans for a weekly showcase at K1 Klub House on Ojijo Road. Thanks to its energetic feel, vibrant African-inspired decor, and never-ending showcase of exceptional local live bands and visiting artists, this is a prime spot for experiencing authentic Kenyan rhythm.",
  },
  {
    title: "Sneak into a Speakeasy",
    body: "From hidden paths to secret entries, Nairobi's speakeasies offer various surprises for an exclusive night out. Hidden in plain sight, RE\\VOLVER in Kyuna is an ultra-private, gorgeous cocktail bar serving up drinks with exotic, culinary-forward ingredients—perfect for elevating your premium nightlife experience. If you're looking for a speakeasy with an incredibly artistic, retro flair, head to Chronos in Lavington Green. Disguised behind a plain “bureau entrance” at the end of a long, mysterious blue corridor, this hidden lounge has a lush rooftop and hand-crafted signature cocktails waiting for you inside.",
  },
  {
    title: "Have a Night Out Full of Laughs",
    body: "Head to the Nairobi Laugh Bar by Standup Collective. The comedy hotspot regularly hosts brilliant improv, live sketches, and sharp stand-up comedy shows from East Africa's top comedians, ensuring there is always something hilarious on the lineup. Or laugh out loud with The Punchline Comedy Club crowd during their famous free midweek show nights at Two Grapes in Kilimani. Come early to grab a table and check out the food menu before heading into the show room with a premium cocktail in hand.",
  },
];

export default function NightlifeGuides() {
  return (
    <section className="bg-white px-6 py-8 sm:px-10 sm:py-10 lg:px-16 lg:py-12">
      <div className="mx-auto max-w-[480px] sm:max-w-[520px] lg:max-w-[560px]">
        <div className="flex flex-col gap-6 sm:gap-7 lg:gap-8">
          {guides.map((guide) => (
            <article key={guide.title}>
              <h2 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-[#00aee6] sm:mb-2 sm:text-[15px]">
                {guide.title}
              </h2>
              <p className="text-[11px] font-normal leading-snug text-[#00aee6] sm:text-xs sm:leading-relaxed lg:text-[13px] lg:leading-relaxed">
                {guide.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
