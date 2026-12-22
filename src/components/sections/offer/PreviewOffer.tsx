import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Film, FileText, Sparkles } from "lucide-react";

export default function PreviewOffer() {
  const benefits = [
    {
      title: "Personalized property assessment",
      description: "Our architectural visualizers analyze your property assets, lighting potential, and spatial floor plan.",
      icon: ShieldCheck,
    },
    {
      title: "Complimentary cinematic sample for selected properties",
      description: "Experience a tailored sample teaser showing how your listing transforms into motion art.",
      icon: Film,
    },
    {
      title: "Customized production proposal",
      description: "Receive a transparent scope, itemized asset breakdown, and estimated delivery timeline.",
      icon: FileText,
    },
  ];

  return (
    <section id="offer" className="py-[var(--section-space)] bg-[#102B24] text-[#F7F5EF] border-t border-[#C5A572]/20 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A572]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-[var(--container)] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A572]/10 border border-[#C5A572]/30 text-[#C5A572] text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complimentary Preview Offer</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-[#F7F5EF]"
          >
            See Your Listing Come to Life.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-[#F7F5EF]/85 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Discover how your next property could look through the lens of Aperture House. Submit your listing for a complimentary project assessment and the opportunity to receive a personalized cinematic preview.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="p-8 bg-[#173B32] border border-[#C5A572]/30 rounded-lg flex flex-col justify-between space-y-4 hover:border-[#C5A572]/60 transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#102B24] border border-[#C5A572]/40 flex items-center justify-center text-[#C5A572] group-hover:bg-[#C5A572] group-hover:text-[#102B24] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-2xl font-light text-[#F7F5EF] leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#F7F5EF]/75 font-light leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A572]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Included in offer</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Button & Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 text-center space-y-4"
        >
          <a
            href="#contact"
            className="inline-block px-9 py-4 rounded-full bg-[#C5A572] text-[#102B24] font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] hover:bg-[#F7F5EF] transition-all duration-300 shadow-xl"
          >
            Request My Free Preview
          </a>

          <p className="text-xs text-[#F7F5EF]/60 font-light tracking-wide max-w-md mx-auto">
            No payment required. Preview availability is subject to property review.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
