import Link from "next/link";

const services = [
  {
    icon: "✈️",
    title: "Airport Transfers",
    desc: "Request private airport transfers to Toronto Pearson, Hamilton, or Buffalo Niagara from the Niagara Region.",
  },
  {
    icon: "💼",
    title: "Corporate Travel",
    desc: "Arrange executive transportation for business meetings, client visits, and corporate events.",
  },
  {
    icon: "❤️",
    title: "Weddings & Events",
    desc: "Plan private chauffeur transportation for your wedding ceremony and related events.",
  },
  {
    icon: "🕐",
    title: "Hourly Chauffeur",
    desc: "Ask about hourly private chauffeur service for events, tours, and other occasions.",
  },
  {
    icon: "📍",
    title: "Long Distance Travel",
    desc: "Request private transportation between Niagara, Toronto, Hamilton, and other Ontario destinations.",
  },
  {
    icon: "❤️",
    title: "Bachelor & Bachelorette Parties",
    desc: "Arrange group transportation for bachelor and bachelorette celebrations.",
  },
];

export const metadata = {
  title: "Airport, Corporate & Wedding Chauffeur Services",
  description:
    "Explore Niagara Black Limo's airport limousine service, private airport transfers, corporate transportation, wedding transportation, and chauffeur services.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <main className="flex-1 pt-32 pb-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl mb-4">Niagara Falls Chauffeur Services</h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-16">
          Arrange private airport transfers, corporate transportation, wedding
          limousine service, and luxury chauffeur travel from Niagara Falls.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {services.map((service) => (
            <div
              key={service.title}
              className="luxury-panel relative border rounded-lg p-8 hover:border-gold transition-colors duration-300 overflow-hidden group"
            >
              <div className="brand-icon w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-2xl mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl text-gold-light mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{service.desc}</p>
              <Link
                href="/contact"
                className="text-gold text-sm hover:underline"
              >
                Book This Service →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
