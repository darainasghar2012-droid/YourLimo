const questions = [
  {
    question: "How do I book a limousine?",
    answer:
      "Enter your pickup location, destination, date, and time in the booking form on our home page. Continue to choose a vehicle and provide the remaining trip details. You can also contact us by phone if you would like help arranging your ride.",
  },
  {
    question: "Do you provide airport transportation?",
    answer:
      "Yes. We arrange private airport transfers, including service to and from Toronto Pearson. Share your flight and pickup details when you contact us so we can confirm the trip.",
  },
  {
    question: "Which cities do you serve?",
    answer:
      "We serve Niagara Falls, Niagara-on-the-Lake, St. Catharines, Toronto, Hamilton, and destinations across Ontario by request. Contact us to confirm availability for your pickup and destination.",
  },
  {
    question: "Can I book hourly transportation?",
    answer:
      "Hourly service may be available depending on your itinerary and date. Contact us with the hours, locations, and timing you have in mind, and we will confirm the options.",
  },
  {
    question: "Do you provide corporate transportation?",
    answer:
      "Yes. We arrange private transportation for business travel, meetings, and corporate events. Get in touch with your schedule and passenger count to discuss your trip.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking as early as you can, especially for airport transfers, special events, and busy travel dates. Availability is not guaranteed until your trip is confirmed.",
  },
  {
    question: "Can I request a specific vehicle?",
    answer:
      "Yes. You can select from the available vehicles during booking or let us know which vehicle you prefer when you contact us. Specific vehicles are subject to availability.",
  },
];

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

        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="luxury-panel group border rounded-xl p-5 md:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-gold-light marker:content-none">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="text-gold transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-gray-300">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}
