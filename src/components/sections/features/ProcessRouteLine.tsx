import Media from "@/components/kit/Media";
import { Info } from "lucide-react";

type ProcessStep = {
  num: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Share photos and plans",
    description: "Send over existing listing photography, architectural drawings, or floor plans to begin modeling.",
    imageSrc: "https://img.b2bpic.net/free-photo/very-important-project-is-serious-aim_329181-10350.jpg",
    imageAlt: "Very important project is a serious aim",
  },
  {
    num: "02",
    title: "Approve the route",
    description: "We chart the cinematic camera walkthrough and establish the key room perspectives for your listing.",
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-shot-white-skyscraper-dark-sky_181624-9265.jpg",
    imageAlt: "Low angle shot of a white skyscraper under a dark sky",
  },
  {
    num: "03",
    title: "Review room stills and a short test",
    description: "Examine key frame lighting, material finishes, and preview a test video clip for full alignment.",
    imageSrc: "https://img.b2bpic.net/free-photo/circular-room-with-pillar-center_250224-318.jpg",
    imageAlt: "Circular room with pillar in center",
  },
  {
    num: "04",
    title: "Receive the finished assets",
    description: "Download high-definition cinematic property films, vertical social edits, and your interactive 3D tour link.",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-cad-engineer-using-tablet-app-office-upgrade-turbine-boosting-power-output_482257-132905.jpg",
    imageAlt: "Close up of cad engineer using tablet app in office to upgrade turbine boosting power output",
  },
];

export default function ProcessRouteLine() {
  return (
    <section id="process" className="py-[var(--section-space)] bg-[#F7F5EF] text-[#1B1B1B] border-t border-[#D6D2C4]">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="pb-12 border-b border-[#D6D2C4] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
              Workflow & Delivery
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-light tracking-tight text-[#102B24]">
              Production Process
            </h2>
          </div>
          <p className="text-sm text-[#1B1B1B]/70 max-w-sm">
            From raw plans to a polished cinematic walkthrough in four streamlined steps.
          </p>
        </div>

        {/* Four Numbered Steps Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="p-6 bg-[#EFECE4] border border-[#D6D2C4] flex flex-col justify-between space-y-6 group hover:border-[#102B24] transition-all"
            >
              <div className="space-y-4">
                <span className="inline-block font-[family-name:var(--font-heading)] text-4xl text-[#C5A572] font-light">
                  {step.num}
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#102B24] leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#1B1B1B]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="overflow-hidden rounded border border-[#D6D2C4] aspect-[4/3]">
                <Media
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Modeling & AI Disclosure Note Card */}
        <div className="mt-12 p-6 sm:p-8 bg-[#102B24] text-[#F7F5EF] border border-[#C5A572]/30 rounded-lg flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="p-3 bg-[#C5A572]/20 text-[#C5A572] rounded-full shrink-0">
            <Info className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-[family-name:var(--font-heading)] text-xl font-light text-[#F7F5EF]">
              3D Modeling & Layout Verification Notice
            </h4>
            <p className="text-sm text-[#F7F5EF]/85 leading-relaxed">
              We utilize 3D spatial modeling and AI-assisted design to craft our cinematic property films and 3D tours. While architectural proportions are faithfully rendered, estimated details may vary; listing agents and brokerages are requested to verify room dimensions and final layout details prior to marketing distribution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
