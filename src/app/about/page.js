export const metadata = {
  title: "Niagara Chauffeur Company",
  description:
    "Learn about Niagara Black Limo, a Niagara Region luxury chauffeur transportation company serving airport transfers, business travel, weddings, and private trips.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main className="flex-1 pt-32 pb-24 px-6 bg-background">
      <div className="luxury-panel border rounded-2xl max-w-3xl mx-auto text-center p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl mb-6">About Niagara Black Limo</h1>
        <p className="text-gray-400 mb-6 leading-relaxed">
          Niagara Black Limo is a luxury chauffeur transportation company serving the
          Niagara Region and selected destinations across Ontario. We arrange
          private rides for airport transfers, business travel, weddings, and
          other occasions.
        </p>
        <p className="text-gray-400 mb-6 leading-relaxed">
          Our listed fleet includes luxury SUVs and executive sedans. Share your
          pickup location, destination, date, and passenger count when you
          contact us so we can discuss your transportation request.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Based in the Niagara Region, Niagara Black Limo serves Niagara Falls,
          St. Catharines, Toronto, Hamilton, and other destinations by request.
        </p>
      </div>

      <section className="max-w-6xl mx-auto mt-16">
        <h2 className="text-3xl md:text-4xl text-center mb-8">
          The Niagara Black Limo Difference
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            ["Airport transportation", "Request a private chauffeur transfer to Toronto Pearson and other nearby airports."],
            ["Luxury SUV options", "Review the SUVs and executive sedans shown on our fleet page."],
            ["Corporate travel", "Arrange transportation for business meetings, clients, and corporate trips."],
            ["Wedding transportation", "Plan private transportation for wedding events and celebrations."],
            ["Clear booking details", "Share your pickup, destination, date, and passenger count when requesting a quote."],
            ["Routes across Ontario", "Ask about transportation between Niagara Falls, the GTA, Hamilton, and nearby destinations."],
          ].map(([title, description]) => (
            <article key={title} className="luxury-panel border rounded-lg p-6">
              <h3 className="text-lg text-gold-light mb-2">{title}</h3>
              <p className="text-gray-300 text-sm">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}