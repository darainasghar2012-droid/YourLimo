import FAQList from "../components/FAQList";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about booking a Niagara Black Limo, airport transfers, service areas, hourly and corporate transportation, and vehicle requests.",
  alternates: { canonical: "/faq" },
};

export default function FAQ() {
  return (
    <main className="flex-1 px-6 pt-32 pb-24 bg-background">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <p className="text-gold uppercase tracking-[0.2em] text-xs mb-3">
            Here to help
          </p>
          <h1 className="text-4xl md:text-5xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Find helpful information about booking your Niagara Black Limo ride
            and the services we provide.
          </p>
        </header>

        <FAQList />
      </div>
    </main>
  );
}
