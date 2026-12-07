import Link from "next/link";

export const metadata = {
  title: "Booking Confirmation",
  description: "Your booking request status from Niagara Black Limo.",
  alternates: { canonical: "/thank-you" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYou() {
  return (
    <main className="flex-1 pt-40 pb-24 px-6 bg-background text-center">
      <div className="luxury-panel border rounded-2xl max-w-xl mx-auto p-8 md:p-12">
        <div className="w-16 h-16 rounded-full bg-gold/10 text-gold text-3xl flex items-center justify-center mx-auto mb-6">
          ✓
        </div>
        <h1 className="text-4xl mb-4">Booking Confirmed</h1>
        <p className="text-gray-400 mb-8">
          Thank you! Your deposit has been received and your ride is booked.
          We&apos;ll be in touch shortly to confirm the final details.
        </p>
        <Link
          href="/"
          className="inline-block border border-gold text-gold px-8 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}