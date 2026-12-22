import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import PreviewOffer from "@/components/sections/offer/PreviewOffer";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero">
        <HeroArchPoster />
      </div>

      <div id="work" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="work">
        <GalleryWindowMerge />
      </div>

      <div id="offer" data-webild-section="PreviewOffer" data-webild-section-id="PreviewOffer-1" data-section="offer">
        <PreviewOffer />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services">
        <ServicesNightList />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine />
      </div>

      <div id="contact" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact">
        <ContactPlumForm />
      </div>
    </>
  );
}
