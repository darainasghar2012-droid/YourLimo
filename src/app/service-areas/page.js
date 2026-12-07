import ServiceAreaOverview from "../components/ServiceAreaOverview";

export const metadata = {
  title: "Niagara Falls, Toronto & Ontario Service Areas",
  description:
    "See Niagara Black Limo's service area across Niagara Falls, St. Catharines, Toronto, Hamilton, and other Ontario destinations.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreas() {
  return (
    <main className="flex-1 pt-24 bg-background">
      <ServiceAreaOverview />
    </main>
  );
}
