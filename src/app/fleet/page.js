import FleetShowcase from "../components/FleetShowcase";
import MovingLimo from "../components/MovingLimo";

export const metadata = {
  title: "Luxury SUV Transportation & Chauffeur Fleet",
  description:
    "Explore Niagara Black Limo's luxury SUV transportation options, including Cadillac Escalade chauffeur service, premium SUVs, and executive sedans.",
  alternates: { canonical: "/fleet" },
};

export default function Fleet() {
  return (
    <main className="flex-1 pt-32 pb-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl mb-4">Luxury SUV Transportation Fleet</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Choose from the vehicles listed below, including Cadillac Escalade
          chauffeur service, luxury SUVs, and executive sedans.
        </p>
      </div>

      <FleetShowcase />
      <div className="mt-16">
        <MovingLimo />
      </div>
    </main>
  );
}