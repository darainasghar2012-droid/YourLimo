import Image from "next/image";
import Link from "next/link";
import MovingLimo from "./components/MovingLimo";
import FadeIn from "./components/FadeIn";
import Testimonials from "./components/Testimonials";

export const metadata = {
  title: "Niagara Falls Limousine Service & Private Chauffeur",
  description:
    "Arrange Niagara Falls limousine service for airport transfers, business travel, weddings, and private chauffeur transportation across Niagara and Ontario.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center px-6 pt-24 overflow-hidden">
        <Image
          src="https://media.base44.com/images/public/69d46fab088f7d4b08dcce00/9a62969fe_generated_image.png"
          alt="YourLimo chauffeur vehicle in Niagara"
          fill
          sizes="100vw"
          quality={75}
          preload
          className="object-cover object-center"
        />
        <div className="hero-image-fade absolute inset-0" />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Headline */}
          <div className="luxury-panel rounded-2xl border p-6 text-center md:p-8 md:text-left">
            <FadeIn>
              <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 flex items-center gap-2 justify-center md:justify-start">
                <span className="w-8 h-px bg-gold inline-block" />
                Luxury Chauffeur Service in Niagara Falls
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Niagara Falls
                <br />
                <span className="text-gold">Limousine Service</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-md mx-auto md:mx-0">
                Private chauffeur service for airport transfers, business
                travel, weddings, and journeys across Niagara and Ontario.
              </p>
              <Link
                href="/contact"
                className="md:hidden inline-block border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
              >
                Start Your Booking
              </Link>
            </FadeIn>

            <a
              href="tel:+14164545125"
              className="md:hidden inline-block border border-gold text-gold px-6 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300"
            >
              Call +1 (416) 454-5125
            </a>
          </div>

          {/* Quote request entry point */}
          <FadeIn delay={300}>
            <div className="luxury-panel hidden md:block border rounded-xl p-8">
              <p className="text-gold uppercase tracking-widest text-xs mb-2">
                Niagara Falls Limo Service
              </p>
              <h2 className="text-2xl mb-6">Request a Private Chauffeur</h2>
              <p className="text-gray-400 text-sm mb-6">
                Tell us your route and travel details to request a personalized
                transportation quote.
              </p>
              <Link
                href="/contact"
                className="block text-center border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
              >
                Start Your Booking
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="luxury-panel border-y py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🚘", title: "Luxury SUV Transportation", desc: "Private rides in a selection of luxury vehicles." },
            { icon: "✈️", title: "Airport Limousine Service", desc: "Private airport transfers to and from Niagara." },
            { icon: "📍", title: "Serving Niagara & Ontario", desc: "Travel between Niagara, Toronto, and nearby cities." },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 100}>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className="brand-icon w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-2xl shrink-0">
                  {item.icon}
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-white font-medium">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <MovingLimo />

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6 bg-background text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl mb-4">Our Services</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            Private transportation for airport journeys, business travel, weddings, and special occasions.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Airport Transfers", desc: "Private airport transportation to Pearson, Hamilton, and nearby airports." },
            { title: "Wedding Transportation", desc: "Chauffeur transportation for wedding days and celebrations." },
            { title: "Corporate Travel", desc: "Executive transportation for meetings and business travel." },
            { title: "Private Chauffeur", desc: "Arrange a dedicated chauffeur for your trip or occasion." },
          ].map((service, i) => (
            <FadeIn key={service.title} delay={i * 100}>
              <div className="luxury-card border rounded-lg p-8 hover:border-gold hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-xl mb-3 text-gold-light">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 px-6 bg-background text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl mb-4">The YourLimo Difference</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            A straightforward way to arrange private transportation around Niagara and Ontario.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
          {[
            { title: "Airport Transportation", desc: "Request private chauffeur airport transportation to Toronto Pearson and other nearby airports." },
            { title: "Luxury SUV Options", desc: "Choose from SUVs and executive sedans shown in our fleet." },
            { title: "Corporate Transportation", desc: "Arrange executive transportation for meetings, clients, and business trips." },
            { title: "Wedding Limousine Service", desc: "Plan private transportation for wedding events and celebrations." },
            { title: "Clear Booking Details", desc: "Share your pickup, destination, date, and passenger count when requesting a quote." },
            { title: "Routes Across Ontario", desc: "Ask about transportation between Niagara Falls, the GTA, Hamilton, and nearby destinations." },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={(i % 3) * 100}>
              <div className="luxury-panel flex items-start gap-4 border rounded-lg p-6 hover:border-gold hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="py-24 px-6 bg-card text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl mb-4">Service Area</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            Private chauffeur transportation serving Niagara Falls and selected Ontario destinations.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto text-left">
          <div className="luxury-panel rounded-lg border p-8">
            <h3 className="text-2xl text-gold-light mb-3">Niagara Falls Airport Transportation</h3>
            <p className="text-gray-400 leading-relaxed">
              Arrange private airport transfers between Niagara and Toronto Pearson,
              Hamilton, Billy Bishop, or Buffalo Niagara. Contact us with your route
              to confirm availability and details.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="text-gold uppercase tracking-widest text-xs mb-3">
                Airport Connections
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { code: "YYZ", name: "Toronto Pearson" },
                  { code: "YHM", name: "Hamilton" },
                  { code: "BUF", name: "Buffalo & Niagara" },
                  { code: "YTZ", name: "Billy Bishop" },
                ].map((airport) => (
                  <div
                    key={airport.code}
                    className="border border-border rounded-md p-3 text-sm"
                  >
                    <span className="text-gold font-medium">{airport.code}</span>
                    <p className="text-gray-400 text-xs">{airport.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-gold uppercase tracking-widest text-xs mb-3">
                Cities We Serve
              </h4>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-300">
                <p className="text-gold">Niagara Falls</p>
                <p>St. Catharines</p>
                <p>Toronto</p>
                <p>Hamilton</p>
                <p>Mississauga</p>
                <p>Oakville</p>
                <p>Brampton</p>
                <p>Burlington</p>
              </div>
            </div>

            <Link
              href="/contact"
              className="text-center border border-gold text-gold px-6 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300"
            >
              Request a Route →
            </Link>
          </div>
        </div>
      </section>

      {/* FLEET PREVIEW */}
      <section className="py-24 px-6 bg-card text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl mb-4">Our Fleet</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
          Explore luxury SUVs and executive sedans available for private chauffeur travel.
          </p>
          <Link
            href="/fleet"
            className="border border-gold text-gold px-8 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300"
          >
            View Fleet
          </Link>
        </FadeIn>
      </section>

      <section className="py-24 px-6 bg-background text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl mb-4">What Our Clients Say</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            Experiences shared by YourLimo clients.
          </p>
        </FadeIn>
        <Testimonials />
      </section>

    </main>
  );
}