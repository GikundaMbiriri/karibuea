import Link from "next/link";

const rows = [
  ["Arts", "Kisumu", "Nairobi", "Diani", "Kilifi", "Nakuru"],
  ["Masai Mara", "Mount Kenya", "Amboseli", "Tsavo"],
  ["Kampala", "Dar Es Salaam", "Nanyuki", "Naivasha"],
  ["Eldoret", "Mombasa", "Lamu", "Malindi", "Watamu"],
];

export default function SocialGrid() {
  return (
    <section className="overflow-hidden border-t border-magenta bg-white py-6 sm:py-8 lg:py-10">
      <div className="flex w-full flex-col items-center justify-center gap-1 sm:gap-1.5 lg:gap-2">
        {rows.map((row, i) => (
          <p
            key={i}
            className="flex w-[110%] flex-wrap items-baseline justify-center gap-x-3 text-center text-2xl font-extrabold uppercase leading-none tracking-tight sm:w-full sm:gap-x-5 sm:text-4xl lg:gap-x-7 lg:text-5xl xl:text-6xl"
          >
            {row.map((place) => (
              <Link
                key={place}
                href="#"
                className="text-[#9ec9e0] transition-colors duration-200 hover:text-sky"
              >
                {place}
              </Link>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
