import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SocialProofBar } from "@/components/sections/SocialProofBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppBubble } from "@/components/layout/WhatsAppBubble";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SocialProofBar />
        <AboutSection />
        <WhyChooseUsSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
        <FinalCtaBanner />
      </main>
      <Footer />
      <WhatsAppBubble />
      <MobileBottomBar />
    </>
  );
}
