import Image from "next/image";
import HomeBookingWidget from "./components/HomeBookingWidget";
import FleetShowcase from "./components/FleetShowcase";
import ServiceAreaOverview from "./components/ServiceAreaOverview";
import Testimonials from "./components/Testimonials";

export const metadata = {
  title: "Niagara Falls Limousine Service & Private Chauffeur",
  description:
    "Book Niagara Black Limo for Niagara Falls limousine service, airport transfers, business travel, weddings, and private chauffeur transportation across Ontario.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex-1">
      <section className="home-booking-hero relative min-h-[100svh] md:min-h-[calc(100svh-4rem)] flex items-center justify-center px-4 pt-16 pb-20 md:pt-24 md:pb-12 overflow-hidden">
        <Image
          src="https://media.base44.com/images/public/69d46fab088f7d4b08dcce00/9a62969fe_generated_image.png"
          alt="Luxury chauffeur vehicle in Niagara Falls"
          fill
          sizes="100vw"
          quality={75}
          preload
          className="object-cover object-center"
        />
        <div className="hero-image-fade absolute inset-0" />
        <div className="relative z-10 w-full max-w-xl">
          <HomeBookingWidget />
        </div>
      </section>

      <section id="fleet" className="px-6 py-20 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold uppercase tracking-[0.2em] text-xs mb-3">
              Travel in comfort
            </p>
            <h2 className="text-3xl md:text-4xl mb-4">Explore Our Fleet</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Choose from premium SUVs and executive sedans for your next ride.
            </p>
          </div>
          <FleetShowcase />
        </div>
      </section>

      <div className="luxury-panel border-y">
        <ServiceAreaOverview compact />
      </div>

      <section id="reviews" className="px-6 py-20 md:py-24 bg-background text-center">
        <div className="max-w-5xl mx-auto">
          <p className="text-gold uppercase tracking-[0.2em] text-xs mb-3">
            Guest experiences
          </p>
          <h2 className="text-3xl md:text-4xl mb-4">Reviews</h2>
          <p className="text-gray-300 mb-12 max-w-2xl mx-auto">
            Read experiences shared by Niagara Black Limo customers or leave a
            review of your own.
          </p>
          <Testimonials />
        </div>
      </section>
    </main>
  );
}
