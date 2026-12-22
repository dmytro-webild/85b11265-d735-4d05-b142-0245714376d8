import { ArrowUp, Mail } from "lucide-react";

export default function FooterPlumPhone() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="py-12 bg-[#0B1E19] text-[#F7F5EF] border-t border-[#C5A572]/20">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#C5A572]/15">
          {/* Brand & Studio Location */}
          <div className="space-y-2">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-light tracking-[0.15em] uppercase text-[#F7F5EF]">
              Aperture House
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A572]">
              Boston Real Estate Visualization Studio · Boston, MA
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em]">
            <a href="#work" className="text-[#F7F5EF]/80 hover:text-[#C5A572] transition-colors">
              Work
            </a>
            <a href="#services" className="text-[#F7F5EF]/80 hover:text-[#C5A572] transition-colors">
              Services
            </a>
            <a href="#process" className="text-[#F7F5EF]/80 hover:text-[#C5A572] transition-colors">
              Process
            </a>
            <a href="#contact" className="text-[#F7F5EF]/80 hover:text-[#C5A572] transition-colors">
              Request a Preview
            </a>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F5EF]/60">
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4 text-[#C5A572]" />
            <a href="mailto:aperturehouse3d@gmail.com" className="hover:text-[#C5A572] transition-colors">
              aperturehouse3d@gmail.com
            </a>
          </div>

          <p>&copy; {new Date().getFullYear()} Aperture House. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#C5A572] hover:text-[#F7F5EF] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
