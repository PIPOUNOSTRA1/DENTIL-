import AnnouncementBar from '@/components/AnnouncementBar';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import ProductAnatomy from '@/components/ProductAnatomy';
import Benefits from '@/components/Benefits';
import SolutionSection from '@/components/SolutionSection';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import UGCSection from '@/components/UGCSection';
import SocialProof from '@/components/SocialProof';
import WhatsAppProof from '@/components/WhatsAppProof';
import ProductShowcase from '@/components/ProductShowcase';
import OfferSection from '@/components/OfferSection';
import CODForm from '@/components/CODForm';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#092119] relative selection:bg-emerald-200">
      {/* 00 — Top Urgency & Free Delivery Trust Bar */}
      <AnnouncementBar />

      <main>
        {/* 01 — HERO: Cinema-Grade Visual Impact + Real Side-Profile Product */}
        <Hero />

        {/* 02 — PROBLEM / DESIRE: The Silent Pain of Gravity & Screen Slouching */}
        <ProblemSection />

        {/* 03 — PRODUCT EXPERIENCE: Real Flat Product (Honeycomb Airflow & Dual Strap Anatomy) */}
        <ProductAnatomy />

        {/* 04 — KEY BENEFITS: Feature → Benefit → Emotional Result */}
        <Benefits />

        {/* 05 — VISUAL DEMONSTRATION: Real Front-View Upward Lift + 3 Easy Steps */}
        <SolutionSection />

        {/* 06 — TRANSFORMATION: Interactive Draggable Before / After Slider */}
        <BeforeAfterSlider />

        {/* 07 — SOCIAL PROOF: 9:16 Video Reels + Verified Omani Customer Testimonials */}
        <UGCSection />
        <SocialProof />

        {/* 07.5 — WHATSAPP PROOF: Behance-Style Real Chat Mockup & Verified Reviews */}
        <WhatsAppProof />

        {/* 08 — OBJECTION HANDLING & REAL SHOWCASE: 360° Real Product Photography */}
        <ProductShowcase />

        {/* 09 — OFFER: High-Converting 3-Package Architecture & Price Anchoring */}
        <OfferSection />

        {/* 10 — COD ORDER FORM: Frictionless Oman Checkout with Real Thumbnail */}
        <CODForm />

        {/* 11 — FAQ: Removing Final Friction with Accordion */}
        <FAQ />

        {/* 12 — FINAL CTA: Emotional Return to Primary Desire & Strong Close */}
        <FinalCTA />
      </main>

      {/* Brand Trust Signals & Guarantee Footer */}
      <Footer />

      {/* Mobile Sticky CTA & Instant WhatsApp Concierge */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </div>
  );
}
