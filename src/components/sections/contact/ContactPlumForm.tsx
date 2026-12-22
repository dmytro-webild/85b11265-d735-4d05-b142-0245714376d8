import { useState } from "react";
import { useSiteForm } from "@/components/kit/submitForm";
import { Mail, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";

export default function ContactPlumForm() {
  const [selectedService, setSelectedService] = useState<string>("Cinematic Property Films");
  const form = useSiteForm();

  const mailtoLink = `mailto:aperturehouse3d@gmail.com?subject=${encodeURIComponent(
    "Aperture House - Free Preview Request"
  )}&body=${encodeURIComponent(
    "Hello Aperture House Team,\n\nI would like to request a complimentary cinematic preview for my property listing.\n\nFull Name:\nBusiness Email:\nProperty Listing URL or Address:\nService of Interest:\nOptional Message:"
  )}`;

  return (
    <section id="contact" className="py-[var(--section-space)] bg-[#102B24] text-[#F7F5EF] border-t border-[#C5A572]/20">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A572]">
              Complimentary Assessment & Preview
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-light tracking-tight text-[#F7F5EF]">
              Let&apos;s Bring Your Listing to Life.
            </h2>
            <p className="text-sm sm:text-base text-[#F7F5EF]/80 font-light max-w-lg mx-auto">
              Submit your property details for a complimentary project assessment and personalized cinematic preview.
            </p>
          </div>

          {/* Form Container */}
          <div className="p-8 sm:p-12 bg-[#173B32] border border-[#C5A572]/30 rounded-lg shadow-xl">
            {form.sent ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <CheckCircle2 className="w-16 h-16 text-[#C5A572] mx-auto" />
                <h3 className="font-[family-name:var(--font-heading)] text-3xl font-light text-[#F7F5EF]">
                  Preview Request Received
                </h3>
                <p className="text-sm text-[#F7F5EF]/80 max-w-md mx-auto leading-relaxed">
                  Thank you. Your property details have been delivered to our team at{" "}
                  <strong className="text-[#C5A572]">aperturehouse3d@gmail.com</strong>. We will review your listing and follow up within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-6">
                {form.honeypot}

                {/* 1. Full Name & 2. Business Email */}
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
                      Business Email *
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

                {/* 3. Property Listing URL or Address */}
                <div className="space-y-2 text-left">
                  <label htmlFor="listing_url_address" className="block text-xs uppercase tracking-[0.15em] text-[#C5A572] font-semibold">
                    Property Listing URL or Address
                  </label>
                  <input
                    id="listing_url_address"
                    name="listing_url_address"
                    type="text"
                    placeholder="e.g. https://listing-url.com or 100 Beacon St, Boston MA"
                    className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors"
                  />
                </div>

                {/* 4. Service of Interest */}
                <div className="space-y-3 text-left">
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#C5A572] font-semibold">
                    Service of Interest
                  </label>
                  <input type="hidden" name="service_of_interest" value={selectedService} />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      "Cinematic Property Films",
                      "Interactive 3D Tours",
                      "Branded Property Websites",
                    ].map((service) => {
                      const active = selectedService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className={`p-3 text-left border rounded text-xs transition-all ${
                            active
                              ? "bg-[#C5A572] text-[#102B24] border-[#C5A572] font-semibold shadow-md"
                              : "bg-[#102B24] text-[#F7F5EF]/80 border-[#C5A572]/30 hover:border-[#C5A572]"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Optional Message */}
                <div className="space-y-2 text-left">
                  <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-[#F7F5EF]/70">
                    Optional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Any specific property details or notes you'd like us to consider..."
                    className="w-full px-4 py-3 bg-[#102B24] border border-[#C5A572]/30 rounded text-sm text-[#F7F5EF] placeholder-[#F7F5EF]/40 focus:outline-none focus:border-[#C5A572] transition-colors resize-none"
                  />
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
                      <strong className="underline">aperturehouse3d@gmail.com</strong>.
                    </p>
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 px-4 py-2 mt-1 rounded bg-[#C5A572] text-[#102B24] font-semibold uppercase tracking-wider text-[11px] hover:bg-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email Draft (aperturehouse3d@gmail.com)
                    </a>
                  </div>
                )}

                {/* Submission & Payment Reassurance */}
                <div className="pt-4 flex flex-col items-center space-y-4">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#C5A572] text-[#102B24] text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hover:bg-[#F7F5EF] transition-all disabled:opacity-50 shadow-lg"
                  >
                    {form.sending ? "Submitting request..." : "Request My Free Preview"}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#F7F5EF]/70">
                    <ShieldCheck className="w-4 h-4 text-[#C5A572]" />
                    <span>No payment required. Submitting a request does not commit you to any paid service.</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
