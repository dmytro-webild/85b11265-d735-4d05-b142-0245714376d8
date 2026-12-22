import { useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPlumForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const form = useSiteForm();

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const mailtoLink = `mailto:sebz@elephdigital.com?subject=${encodeURIComponent(
    "Aperture House - Quote Inquiry"
  )}&body=${encodeURIComponent(
    "Hello Aperture House Team,\n\nI would like to request a quote for an upcoming property listing.\n\nName:\nBrokerage:\nListing Link:\nTarget Launch Date:\nServices Needed:\nNotes:"
  )}`;

  return (
    <section id="contact" className="py-[var(--section-space)] bg-[#102B24] text-[#F7F5EF] border-t border-[#C5A572]/20">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A572]">
              Inquiries & Proposals
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-light tracking-tight text-[#F7F5EF]">
              What&apos;s your next listing?
            </h2>
            <p className="text-sm sm:text-base text-[#F7F5EF]/80 font-light max-w-lg mx-auto">
              Tell us about your property. We will review your plans and prepare a custom visualization quote for your team.
            </p>
          </div>

          {/* Form Container */}
          <div className="p-8 sm:p-12 bg-[#173B32] border border-[#C5A572]/30 rounded-lg shadow-xl">
            {form.sent ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-16 h-16 text-[#C5A572] mx-auto" />
                <h3 className="font-[family-name:var(--font-heading)] text-3xl font-light text-[#F7F5EF]">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#F7F5EF]/80 max-w-md mx-auto leading-relaxed">
                  Thank you. Your listing details have been delivered to our team at{" "}
                  <strong className="text-[#C5A572]">sebz@elephdigital.com</strong>. We will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-6">
                {form.honeypot}

                {/* Name & Email (Required) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 text-left">
                    <label htmlFor="name" className="block text-xs uppercase tracking-[0.15em] text-[#C5A572] font-semibold">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-[#C5A572] font-semibold">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. "
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                    />
                  </div>
                </div>

                {/* Brokerage & Listing Link (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 text-left">
                    <label htmlFor="brokerage" className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                      Brokerage (Optional)
                    </label>
                    <input
                      id="brokerage"
                      name="brokerage"
                      type="text"
                      placeholder="e.g. Compass / Gibson Sotheby's"
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="listing_link" className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                      Listing Link or Address (Optional)
                    </label>
                    <input
                      id="listing_link"
                      name="listing_link"
                      type="text"
                      placeholder="e.g. Beacon St, Boston MA"
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                    />
                  </div>
                </div>

                {/* Services Checkboxes (Optional) */}
                <div className="space-y-3 text-left">
                  <span className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                    Services Needed (Optional)
                  </span>
                  <input type="hidden" name="services" value={selectedServices.join(", ")} />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      "Property films",
                      "Interactive tours",
                      "Branded property websites",
                    ].map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`p-3 text-left border rounded text-xs transition-all ${
                            active
                              ? "bg-[#C5A572] text-[#102B24] border-[#C5A572] font-semibold"
                              : "bg-[#102B24] text-[#F7F5EF]/80 border-[#C5A572]/30 hover:border-[#C5A572]"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Launch Date & Notes (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-2 text-left sm:col-span-1">
                    <label htmlFor="launch_date" className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                      Target Launch Date
                    </label>
                    <input
                      id="launch_date"
                      name="launch_date"
                      type="text"
                      placeholder="e.g. Late Spring"
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                    />
                  </div>

                  <div className="space-y-2 text-left sm:col-span-2">
                    <label htmlFor="notes" className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                      Listing Notes / Special Requirements
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={2}
                      placeholder="Any specific architectural details or features to highlight..."
                      className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Error / Disconnected Fallback Notice */}
                {form.failed && (
                  <div className="p-4 bg-red-950/60 border border-red-500/40 rounded text-xs text-red-200 text-left space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Form submission notice:</span>
                    </div>
                    <p>
                      In preview mode or if disconnected, your inquiry can be sent directly via email to{" "}
                      <strong className="underline">sebz@elephdigital.com</strong>.
                    </p>
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 px-4 py-2 mt-1 rounded bg-[#C5A572] text-[#102B24] font-semibold uppercase tracking-wider text-[11px] hover:bg-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email Draft (sebz@elephdigital.com)
                    </a>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C5A572] text-[#102B24] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F7F5EF] transition-all disabled:opacity-50"
                  >
                    {form.sending ? "Sending inquiry..." : "Request my quote"}
                  </button>

                  <a
                    href={mailtoLink}
                    className="text-xs text-[#C5A572] hover:underline flex items-center gap-1 opacity-80 hover:opacity-100"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Or email sebz@elephdigital.com</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
