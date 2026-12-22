import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import ProcessRouteLine from "@/components/sections/features/ProcessRouteLine";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Aperture House"
          script="Boston"
          labelLeft="Real Estate"
          labelRight="Reimagined"
          marquee={[
            "Cinematic Films",
            "3D Tours",
            "Visualization",
            "Architectural"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/neo-brutalism-inspired-building_23-2151004679.jpg"
          imageAlt="luxury architectural home exterior at dusk"
          cta={{
            text: "Watch the film",
            href: "#gallery"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="BRISA"
          quote="Follow the camera through the home, then choose your own route."
          credit="Fictional residence / Studio concept"
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-interior-shot-modern-house-with-white-relaxing-walls-furniture-technology_181624-2077.jpg"
          imageAlt="Beautiful interior shot of a modern house with white relaxing walls and furniture and technology"
          items={[
            {
              title: "Living pavilion",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-with-wood-paneling-large-windows_23-2152016398.jpg?_wi=1",
              imageAlt: "modern room with wood paneling"
            },
            {
              title: "Wood wall detail",
              imageSrc: "https://img.b2bpic.net/free-photo/background-zoom-calls-with-plant-chair_23-2149684452.jpg",
              imageAlt: "Background for zoom calls with plant and chair"
            },
            {
              title: "Custom shelving",
              imageSrc: "https://img.b2bpic.net/free-photo/colorful-pottery-shelf-home-decor_53876-143247.jpg",
              imageAlt: "Colorful pottery on a shelf home decor"
            },
            {
              title: "Kitchen display",
              imageSrc: "https://img.b2bpic.net/free-photo/wooden-cutting-board-with-salt-pepper_23-2148796320.jpg",
              imageAlt: "Wooden cutting board with salt and pepper"
            },
            {
              title: "Lounge seating",
              imageSrc: "https://img.b2bpic.net/free-photo/interior-living-room-with-sofa-decorative-items_169016-5930.jpg",
              imageAlt: "interior of the living room with a sofa and decorative items ."
            },
            {
              title: "Table accents",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-roman-figure-carving_23-2149413128.jpg",
              imageAlt: "Beautiful roman figure carving"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Property films",
              description: "A guided walkthrough from the front door through the home, plus vertical edits for social media.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-styled-entryway_23-2150695961.jpg",
              imageAlt: "modern living room with large painting"
            },
            {
              title: "Interactive tours",
              description: "Buyers choose rooms from a floor plan, move between floors and explore simulated daylight.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-with-wood-paneling-large-windows_23-2152016398.jpg?_wi=2",
              imageAlt: "modern room with wood paneling"
            },
            {
              title: "Branded property websites",
              description: "Bring the film, enhanced photos, agent details and showing inquiries together on one page.",
              imageSrc: "https://img.b2bpic.net/free-photo/creative-fengshui-practice-arrangement_23-2149135750.jpg?_wi=1",
              imageAlt: "decorative items on a table"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/view-light-lamp-with-futuristic-design_23-2151037593.jpg"
          imageAlt="View of light lamp with futuristic design"
          cta={{
            text: "Request a quote",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Listing Packages"
          script="packages"
          items={[
            {
              name: "Property Film",
              price: "Inquire",
              period: "per listing",
              description: "Guided walkthrough film from entrance through the interior with vertical social edits.",
              specs: [
                {
                  label: "Format",
                  value: "4K & Vertical"
                },
                {
                  label: "Turnaround",
                  value: "48 Hours"
                },
                {
                  label: "Coverage",
                  value: "Full Home"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-grey-armchair-modern-living-room-moody-interior-design-with-textured-rug_169016-72699.jpg",
              imageAlt: "Elegant grey armchair in modern living room moody interior design with textured rug",
              cta: {
                text: "Request quote",
                href: "#contact-plum-form"
              }
            },
            {
              name: "3D Virtual Tour",
              price: "Inquire",
              period: "per listing",
              description: "Self-guided interactive tour allowing buyers to explore rooms, floors and lighting.",
              specs: [
                {
                  label: "Format",
                  value: "3D Floorplan"
                },
                {
                  label: "Turnaround",
                  value: "48 Hours"
                },
                {
                  label: "Coverage",
                  value: "All Floors"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263508.jpg",
              imageAlt: "Photorealistic wooden house interior with timber decor and furnishings",
              cta: {
                text: "Request quote",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Listing Site",
              price: "Inquire",
              period: "per listing",
              description: "Dedicated property website combining cinematic video, photos, floor plans and agent info.",
              specs: [
                {
                  label: "Format",
                  value: "Custom Web"
                },
                {
                  label: "Turnaround",
                  value: "72 Hours"
                },
                {
                  label: "Coverage",
                  value: "Full Package"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-device-table_23-2150994346.jpg",
              imageAlt: "Still life of device on table",
              cta: {
                text: "Request quote",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessRouteLine" data-webild-section-id="ProcessRouteLine-1" data-section="process">
        <ProcessRouteLine
          aside="The Process"
          items={[
            {
              title: "1. Send media",
              description: "Step 1",
              imageSrc: "https://img.b2bpic.net/free-photo/image-engineering-objects-workplace-top-view-construction-concept-engineering-tools-vintage-tone-retro-filter-effect-soft-focus-selective-focus_1418-707.jpg",
              imageAlt: "Image of engineering objects on workplace top view.Construction concept. Engineering tools.Vintage tone retro filter effect,soft focus(selective focus)"
            },
            {
              title: "2. Set route",
              description: "Step 2",
              imageSrc: "https://img.b2bpic.net/free-photo/living-room-items_23-2148848668.jpg",
              imageAlt: "decorative items on a shelf"
            },
            {
              title: "3. Test stills",
              description: "Step 3",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-kitchen-items-counter_23-2148848701.jpg",
              imageAlt: "kitchen items on a tray"
            },
            {
              title: "4. Delivery",
              description: "Step 4",
              imageSrc: "https://img.b2bpic.net/free-photo/schemes-building_23-2147785579.jpg",
              imageAlt: "Schemes of building"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Cinematic Vision"
          label="Crafted for Boston listing agents"
          placeTitle="BOSTON STUDIO"
          description="We transform floor plans and listing photography into elegant digital tours and architectural films that captivate prospective buyers."
          note="Editorial real estate visualizer"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-interior-with-wood-paneling-large-windows_23-2152016398.jpg?_wi=3",
              imageAlt: "modern room with wood paneling"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/wood-kitchen-cabinets-with-open-shelves-close-up-natural-minimal-design-with-plants_169016-72277.jpg",
              imageAlt: "Wood kitchen cabinets with open shelves close up natural minimal design with plants"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The cinematic walkthrough gave our listing an editorial feel. Buyers loved exploring every room.",
              name: "Natalie Price",
              role: "Listing Agent, Beacon Hill"
            },
            {
              quote: "Interactive 3D tours allowed remote buyers to navigate the detailed floor plan with complete ease.",
              name: "Tyler Hayes",
              role: "Brokerage Director, Boston"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/creative-fengshui-practice-arrangement_23-2149135750.jpg?_wi=2"
          imageAlt="decorative items on a table"
          ariaLabel="Client feedback"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="What's your next listing?"
          script="Inquiry"
          options={[
            "Property Films",
            "Interactive 3D Tours",
            "Branded Listing Websites",
            "Full Package"
          ]}
          submitText="Request my quote"
          labels={{
            name: "Full Name",
            email: "Email Address",
            enquiry: "Service Requested",
            message: "Listing Details & Notes",
            sending: "Sending...",
            sent: "Request Sent",
            error: "Not sent, please try again",
            thanks: "Thank you, we will reach out shortly."
          }}
        />
      </div>
    </>
  );
}
