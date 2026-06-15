import { SectionHeading } from "../ui/SectionHeading";
import { WhyCard } from "../ui/WhyCard";
import { whyCards } from "@/data/whyCards";
import { StaggerChildren } from "../animations/StaggerChildren";
import { FadeIn } from "../animations/FadeIn";

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#1B120D] relative">
      {/* Texture */}
      <div className="absolute inset-0 bg-grain pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20 relative z-10">
        <SectionHeading
          label="Why Us"
          heading="No Shortcuts."
          subheading="We believe in doing things the hard way. Because it tastes better."
          theme="dark"
          className="mb-16 md:mb-24"
        />

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.15}>
          {whyCards.map((card) => (
            <FadeIn key={card.id}>
              <WhyCard card={card} />
            </FadeIn>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
