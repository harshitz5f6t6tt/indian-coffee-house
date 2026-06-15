import { SectionHeading } from "../ui/SectionHeading";
import { StatPill } from "../ui/StatPill";
import { SlideIn } from "../animations/SlideIn";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#F8F4EE] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Column */}
          <div className="w-full lg:w-1/2 relative group">
            <SlideIn direction="left" distance={32}>
              <div className="relative aspect-[3/4] w-full max-w-[480px] mx-auto overflow-hidden rounded-sm">
                <Image
                  src="/images/about/about-story.webp"
                  alt="Making fresh dosa at Indian Coffee House"
                  fill
                  className="object-cover sepia-[0.15] saturate-[1.1] brightness-[0.95] transition-all duration-700 group-hover:sepia-0 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[#C08A5B]/10 mix-blend-color transition-opacity duration-500 group-hover:opacity-0" />
              </div>
              {/* Bottom-left accent corner */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-[#C08A5B] -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
            </SlideIn>
          </div>

          {/* Text Column */}
          <div className="w-full lg:w-1/2">
            <SlideIn direction="right" distance={32} delay={0.2}>
              <SectionHeading
                label="Our Story"
                heading="A Legacy of Taste."
                align="left"
                className="mb-8"
              />
              
              <div className="prose prose-lg text-[#2D1B12]/80 leading-[1.85] mb-12 relative">
                <span className="float-left text-[4rem] leading-[0.8] font-serif text-[#C08A5B] mr-4 mt-2">I</span>
                <p>
                  t started in 1985 with a simple idea: serve real food, made fresh, to the people of Unchahar. We didn&rsquo;t use shortcuts then, and we don&rsquo;t use them now.
                </p>
                <p>
                  From our legendary thick cold coffee to our paper-thin dosas and spicy chole bhature, every recipe has been perfected over three decades. We are proud to be the place where families celebrate, students meet, and memories are made.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <StatPill value="35+" label="Years" variant="primary" />
                <StatPill value="4.1" label="Rating" icon="⭐" />
                <StatPill value="100%" label="Veg" variant="ghost" />
              </div>
            </SlideIn>
          </div>

        </div>
      </div>
    </section>
  );
}
