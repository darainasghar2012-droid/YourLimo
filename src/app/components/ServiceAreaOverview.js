import Link from "next/link";

const serviceAreas = [
  "Niagara Falls",
  "Niagara-on-the-Lake",
  "St. Catharines",
  "Welland",
  "Thorold",
  "Grimsby",
  "West Lincoln",
  "Port Dover",
  "Stoney Creek",
  "Hamilton",
  "London, ON",
  "Toronto",
  "Toronto Pearson (YYZ)",
  "Barrie",
  "Orillia",
  "Muskoka",
  "Oshawa",
  "Pickering",
  "Ajax",
  "Kingston, ON",
  "Ottawa",
  "Montreal",
  "Quebec City",
  "Mississauga",
  "Oakville",
  "Brampton",
  "Burlington",
];

export default function ServiceAreaOverview({ compact = false }) {
  return (
    <section className={`px-6 ${compact ? "py-14" : "py-24"}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-gold uppercase tracking-[0.2em] text-xs mb-3">
            Service coverage
          </p>
          <h2 className="text-3xl md:text-4xl mb-4">
            Serving Niagara Falls and Ontario
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Private chauffeur transportation from the Niagara Region to
            destinations in Toronto, Hamilton, and surrounding areas. Contact us
            to confirm availability for your route.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="lg:col-span-3 min-h-[300px] md:min-h-[380px] overflow-hidden rounded-xl border border-border">
            <iframe
              title="Map of Niagara Falls and surrounding Ontario service areas"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-80.7%2C42.8%2C-78.4%2C44.0&layer=mapnik&marker=43.0896%2C-79.0849"
              className="service-area-map w-full h-full min-h-[300px] md:min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="luxury-panel lg:col-span-2 border rounded-xl p-6 md:p-8">
            <h3 className="text-2xl text-gold-light mb-3">Cities we serve</h3>
            <p className="text-gray-300 text-sm mb-5">
              Service is arranged by request; ask us to confirm your pickup and
              destination.
            </p>
            <div className="max-h-56 overflow-y-auto overscroll-contain pr-2" tabIndex={0} aria-label="Scrollable list of service areas">
              <ul className="grid grid-cols-2 gap-x-3 gap-y-3 text-gray-200">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span className="text-gold" aria-hidden="true">•</span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            {!compact && (
              <Link
                href="/contact"
                className="mt-7 inline-block border border-gold text-gold px-6 py-3 rounded-full uppercase tracking-widest text-xs hover:bg-gold hover:text-black transition-colors"
              >
                Ask about your route
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
