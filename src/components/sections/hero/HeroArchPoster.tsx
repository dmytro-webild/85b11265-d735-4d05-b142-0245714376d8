import { motion } from "motion/react";
import Media from "@/components/kit/Media";

type HeroArchPosterProps = {
  imageSrc?: string;
  imageAlt?: string;
};

export default function HeroArchPoster({
  imageSrc = "https://img.b2bpic.net/free-photo/3d-house-model-with-modern-architecture_23-2151004062.jpg",
  imageAlt = "3d house model with modern architecture",
}: HeroArchPosterProps) {
  return (
    <section id="hero" className="relative min-h-svh w-full flex items-center text-white overflow-hidden bg-[#102B24]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Media
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center sm:object-[center_30%]"
        />
        {/* Dark gradient behind left-aligned text to keep house visible on phones */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B24]/90 via-[#102B24]/60 to-transparent max-sm:from-[#102B24]/95 max-sm:via-[#102B24]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B24] via-transparent to-[#102B24]/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-[var(--container)] mx-auto pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#C5A572] uppercase">
              BOSTON / REAL ESTATE VISUALIZATION
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.95] text-[#F7F5EF]"
          >
            Real Estate. Reimagined.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-[#F7F5EF]/85 font-light leading-relaxed max-w-xl"
          >
            Transform your property listings into cinematic films and interactive 3D experiences that buyers can explore from anywhere.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full bg-[#C5A572] text-[#102B24] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] hover:bg-[#F7F5EF] transition-all duration-300 shadow-lg"
            >
              Request a Free Preview
            </a>
            <a
              href="#work"
              className="px-7 py-3.5 rounded-full border border-[#F7F5EF]/60 text-[#F7F5EF] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] hover:border-[#C5A572] hover:text-[#C5A572] transition-all duration-300"
            >
              Watch the Film
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
