const questions = [
  {
    question: "How do I book a limousine?",
    answer:
      "Enter your pickup location, destination, date, and time in the booking form. Continue to choose a vehicle and provide the remaining trip details, or contact us for help arranging your ride.",
  },
  {
    question: "Do you provide airport transportation?",
    answer:
      "Yes. We arrange private airport transfers, including service to and from Toronto Pearson. Share your flight and pickup details so we can confirm the trip.",
  },
  {
    question: "Which cities do you serve?",
    answer:
      "We serve Niagara Falls, Niagara-on-the-Lake, St. Catharines, Toronto, Hamilton, and destinations across Ontario by request. Contact us to confirm your route.",
  },
  {
    question: "Can I book hourly transportation?",
    answer:
      "Hourly service may be available depending on your itinerary and date. Contact us with your schedule and we will confirm the options.",
  },
  {
    question: "Do you provide corporate transportation?",
    answer:
      "Yes. We arrange private transportation for business travel, meetings, and corporate events. Get in touch with your schedule and passenger count.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking as early as you can, especially for airport transfers, special events, and busy travel dates. Availability is not guaranteed until your trip is confirmed.",
  },
  {
    question: "Can I request a specific vehicle?",
    answer:
      "Yes. You can select an available vehicle during booking or tell us your preference when you contact us. Specific vehicles are subject to availability.",
  },
];

export default function FAQList({ limit }) {
  const visibleQuestions = limit ? questions.slice(0, limit) : questions;

  return (
    <div className="space-y-3">
      {visibleQuestions.map(({ question, answer }) => (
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
  );
}
