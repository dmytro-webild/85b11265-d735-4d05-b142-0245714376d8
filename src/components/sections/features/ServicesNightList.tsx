import Media from "@/components/kit/Media";

type ServiceItem = {
  num: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "Property films.",
    description: "A guided walkthrough from the front door through the home, plus vertical edits for social media.",
    imageSrc: "photo://modern architectural luxury home doorway entryway film shot",
    imageAlt: "Property film walkthrough example",
  },
  {
    num: "02",
    title: "Interactive tours.",
    description: "Buyers choose rooms from a floor plan, move between floors and explore simulated daylight.",
    imageSrc: "photo://modern architectural floorplan 3d room overview interior",
    imageAlt: "Interactive 3D tour preview",
  },
  {
    num: "03",
    title: "Branded property websites.",
    description: "Bring the film, enhanced photos, agent details and showing inquiries together on one page.",
    imageSrc: "photo://luxury real estate digital tablet property website showcase",
    imageAlt: "Branded property website showcase",
  },
];

export default function ServicesNightList() {
  return (
    <section id="services" className="py-[var(--section-space)] bg-[#102B24] text-[#F7F5EF]">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="pb-12 border-b border-[#C5A572]/20 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
            Studio Capabilities
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#F7F5EF]">
            One listing, three ways in.
          </h2>
        </div>

        {/* Editorial Rows */}
        <div className="divide-y divide-[#C5A572]/20">
          {SERVICES.map((item) => (
            <div
              key={item.num}
              className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
            >
              <div className="lg:col-span-1 text-[#C5A572] font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-light">
                {item.num}
              </div>

              <div className="lg:col-span-5 space-y-3">
                <h3 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-light text-[#F7F5EF] group-hover:text-[#C5A572] transition-colors">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-[#F7F5EF]/80 font-light leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>

              <div className="lg:col-span-6 overflow-hidden rounded bg-[#1A3B32]">
                <Media
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 pt-8 border-t border-[#C5A572]/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[#F7F5EF]/70 uppercase tracking-[0.15em]">
            Custom packages available for single-family estates & new developments
          </p>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full bg-[#C5A572] text-[#102B24] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#F7F5EF] transition-colors shrink-0"
          >
            Request a quote
          </a>
        </div>
      </div>
    </section>
  );
}
