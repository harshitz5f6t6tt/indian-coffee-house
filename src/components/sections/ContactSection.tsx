"use client";

import { useState, useEffect } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { BUSINESS_INFO } from "@/lib/constants";
import { FadeIn } from "../animations/FadeIn";
import { Button } from "../ui/Button";
import { MapPin, Clock, Phone } from "lucide-react";

export function ContactSection() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpen = () => {
      const hour = new Date().getHours();
      setIsOpen(hour >= 8 && hour < 22);
    };
    checkOpen();
    // Re-check every minute so badge stays accurate
    const interval = setInterval(checkOpen, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1B120D] border-b border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-20">
        
        <SectionHeading
          label="Contact"
          heading="Come Visit Us"
          subheading="in Unchahar."
          theme="dark"
          className="mb-16 md:mb-24"
        />

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Info Card */}
          <FadeIn className="w-full lg:w-[400px] shrink-0 bg-[#2D1B12] rounded-xl p-8 md:p-10 flex flex-col gap-8 shadow-2xl">
            
            <div className="flex items-start gap-4">
              <MapPin className="text-[#C08A5B] shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-serif text-lg text-white mb-2">Location</h4>
                <p className="text-[15px] text-white/70 leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <div className="w-full h-[1px] bg-white/5" />

            <div className="flex items-start gap-4">
              <Clock className="text-[#C08A5B] shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-serif text-lg text-white mb-2 flex items-center gap-3">
                  Hours
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${isOpen ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                    {isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </h4>
                <p className="text-[15px] text-white/70 leading-relaxed">
                  {BUSINESS_INFO.hours}
                </p>
              </div>
            </div>

            <div className="w-full h-[1px] bg-white/5" />

            <div className="flex items-start gap-4">
              <Phone className="text-[#C08A5B] shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-serif text-lg text-white mb-2">Call Us</h4>
                <p className="text-[15px] text-white/70 leading-relaxed mb-4">
                  {BUSINESS_INFO.phone}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button href={BUSINESS_INFO.phoneLink} size="sm">Call Now</Button>
                  <Button href={BUSINESS_INFO.whatsappLink} variant="whatsapp" size="sm">WhatsApp</Button>
                </div>
              </div>
            </div>

          </FadeIn>

          {/* Google Maps Embed */}
          <FadeIn delay={0.2} className="w-full lg:flex-1 rounded-xl overflow-hidden border-t-4 border-[#C08A5B] h-[350px] sm:h-[450px] lg:h-auto lg:min-h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.829330515652!2d81.525869!3d26.148536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3999650b4c2b2c4b%3A0x9c7e8b6f1e2b6a0b!2sNTPC%20Township%2C%20Unchahar%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Indian Coffee House location on Google Maps"
              className="w-full h-full grayscale-[30%] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
            />
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
