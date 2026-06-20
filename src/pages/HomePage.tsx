import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricsMediaCards from '@/components/sections/metrics/MetricsMediaCards';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      tag="Luxury Real Estate"
      title="Redefining Luxury Living in Florida"
      description="Antonio Lopez P.A. offers unparalleled expertise in acquiring and marketing the region's most prestigious estates."
      primaryButton={{
        text: "View Properties",
        href: "#properties",
      }}
      secondaryButton={{
        text: "Contact Agent",
        href: "#contact",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/scene-with-photorealistic-logistics-operations-proceedings_23-2151468888.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="A Legacy of Discretion, Excellence, and Results."
      primaryButton={{
        text: "Learn More",
        href: "#",
      }}
    />
    </SectionErrorBoundary>
  </div>

  <div id="properties" data-section="properties">
    <SectionErrorBoundary name="properties">
          <FeaturesRevealCardsBento
      tag="Portfolio"
      title="Exquisite Residences"
      description="Curated selection of premier listings tailored to refined tastes."
      items={[
        {
          title: "Modern Waterfront Mansion",
          description: "Opulent living on the bay.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-modern-dining-room-living-room-with-luxury-decor_105762-2251.jpg",
        },
        {
          title: "Mediterranean Estate",
          description: "Timeless architectural elegance.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/design-house-modern-villa-with-open-plan-living-private-bedroom-wing-large-terrace-with-privacy_1258-169738.jpg",
        },
        {
          title: "Penthouse Suite",
          description: "Sky-high panoramic vistas.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-elegant-bedroom-interior_23-2151995363.jpg",
        },
        {
          title: "Contemporary Villa",
          description: "Minimalist luxury redefined.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/decorative-design-gardening-natural-plant-tree_53876-14209.jpg",
        },
        {
          title: "Gated Enclave Property",
          description: "Ultimate privacy and security.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-white-minimal-kitchen-with-wood-decoration_105762-2210.jpg",
        },
        {
          title: "Coastal Retreat",
          description: "Seamless oceanfront connection.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-modern-bathroom-with-window-overlooking-city_169016-26703.jpg",
        },
        {
          title: "Historical Restoration",
          description: "Period charm meets modern luxury.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/young-smart-light-haired-girl-with-bob-hairstyle-casual-clothes-sitting-chair-modern-library-reading-favourite-book-relaxing-after-long-day-study_176420-8324.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsMediaCards
      tag="Performance"
      title="Proven Market Results"
      description="Antonio Lopez P.A. leads with data-driven strategy and deep market insight."
      metrics={[
        {
          value: "$500M+",
          title: "Total Volume Sold",
          description: "A track record of high-value transactions.",
          imageSrc: "http://img.b2bpic.net/free-photo/mortgage-house-loan-website-login-graphic-concept_53876-124871.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialQuoteCards
      tag="Client Experience"
      title="White Glove Service"
      description="What our clients say about the Antonio Lopez experience."
      testimonials={[
        {
          name: "Robert Sterling",
          role: "Private Investor",
          quote: "Antonio's dedication to discretion and market nuance is unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-portrait-beautiful-woman_23-2148317338.jpg",
        },
        {
          name: "Linda Chen",
          role: "Developer",
          quote: "Seamless acquisition, incredible insight. The definitive luxury choice.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-woman-drinking-coffee_23-2148020563.jpg",
        },
        {
          name: "Sarah Miller",
          role: "CEO",
          quote: "Antonio made the impossible possible. A truly exceptional service.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-elder-woman-kitchen-holding-tablet_23-2148419314.jpg",
        },
        {
          name: "David Thorne",
          role: "Entrepreneur",
          quote: "Deep connections and effortless execution. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-bearded-man-brown-suit-wearing-glasses-looking-smiling-cheerfully_141793-111775.jpg",
        },
        {
          name: "Elena Rodriguez",
          role: "Interior Designer",
          quote: "Visionary approach to residential real estate. Simply elite.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-couple-date-redhead-bearded-male-hugging-cute-blonde-female-autumn-park_613910-9726.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Guidance"
      title="Advisory Insights"
      description="Common questions regarding luxury property transactions."
      items={[
        {
          question: "What is your approach to property valuation?",
          answer: "We utilize proprietary data analysis to identify exact market positioning.",
        },
        {
          question: "Do you offer private, off-market listings?",
          answer: "Yes, we maintain a highly confidential database of off-market premier estates.",
        },
        {
          question: "How do you handle negotiations?",
          answer: "We employ sophisticated negotiation strategies optimized for the ultra-high-net-worth segment.",
        },
        {
          question: "Do you work with international clients?",
          answer: "Our network spans across borders to facilitate seamless international acquisitions.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Inquire"
      text="Start your luxury journey today."
      primaryButton={{
        text: "Schedule Consultation",
        href: "#",
      }}
      secondaryButton={{
        text: "Email Direct",
        href: "mailto:antonio@lopezpa.com",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
