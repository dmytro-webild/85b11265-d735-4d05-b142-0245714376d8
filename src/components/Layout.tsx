import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Aperture House"
          cta={{
            text: "Request a quote",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Aperture House"
          phone="+1 (617) 391-8240"
          email="sebz@elephdigital.com"
          address={[
            "Boston, MA"
          ]}
          columns={[
            {
              title: "Work & Services",
              links: [
                {
                  text: "Featured Project",
                  href: "#gallery"
                },
                {
                  text: "Visualization Services",
                  href: "#services"
                },
                {
                  text: "Production Process",
                  href: "#process"
                }
              ]
            },
            {
              title: "Inquiries",
              links: [
                {
                  text: "Request a Quote",
                  href: "#contact-plum-form"
                },
                {
                  text: "Direct Email",
                  href: "mailto:sebz@elephdigital.com"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "About Studio",
                  href: "#about"
                }
              ]
            }
          ]}
          legal="© 2026 Aperture House. All rights reserved."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
