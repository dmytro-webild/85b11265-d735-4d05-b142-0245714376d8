import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#102B24] text-[#F7F5EF] shadow-md border-b border-[#C5A572]/20 py-4"
          : "bg-transparent text-white py-6"
      }`}
    >
      <div className="w-[var(--container)] mx-auto flex items-center justify-between">
        {/* Brand wordmark */}
        <a
          href="#"
          className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-light tracking-[0.2em] uppercase transition-opacity hover:opacity-80"
        >
          Aperture House
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Desktop navigation" className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] font-medium transition-colors hover:text-[#C5A572]"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full border border-[#C5A572] text-[#C5A572] hover:bg-[#C5A572] hover:text-[#102B24] text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300"
          >
            Request a Preview
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-3">
          <a
            href="#contact"
            className="px-3 py-1.5 rounded-full border border-[#C5A572] text-[#C5A572] text-[10px] font-semibold uppercase tracking-wider"
          >
            Request a Preview
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="p-2 text-current focus:outline-none"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-[#102B24] text-[#F7F5EF] z-40 flex flex-col p-8 border-t border-[#C5A572]/20 animate-fadeIn">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-6 text-left">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-[family-name:var(--font-heading)] text-3xl font-light hover:text-[#C5A572] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-block self-start mt-4 px-6 py-3 rounded-full border border-[#C5A572] text-[#C5A572] text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Request a Preview
            </a>
          </nav>
          <div className="mt-auto pt-8 border-t border-white/10 text-xs opacity-60">
            <p>Boston Real Estate Visualization Studio</p>
            <p className="mt-1">aperturehouse3d@gmail.com</p>
          </div>
        </div>
      )}
    </header>
  );
}
