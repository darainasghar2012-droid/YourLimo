export const metadata = {
  title: "Niagara Chauffeur Company",
  description:
    "Learn about YourLimo, a Niagara Region luxury chauffeur transportation company serving airport transfers, business travel, weddings, and private trips.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main className="flex-1 pt-32 pb-24 px-6 bg-background">
      <div className="luxury-panel border rounded-2xl max-w-3xl mx-auto text-center p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl mb-6">About YourLimo Chauffeur Service</h1>
        <p className="text-gray-400 mb-6 leading-relaxed">
          YourLimo is a luxury chauffeur transportation company serving the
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
          Based in the Niagara Region, YourLimo serves Niagara Falls,
          St. Catharines, Toronto, Hamilton, and other destinations by request.
        </p>
      </div>
    </main>
  );
}