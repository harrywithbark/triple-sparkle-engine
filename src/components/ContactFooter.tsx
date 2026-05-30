import { useEffect, useState } from "react";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

export function ContactFooter() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDay, setCurrentDay] = useState("");

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour * 60 + minute;

      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      setCurrentDay(days[day]);

      let openTime = 0;
      let closeTime = 0;

      if (day === 0) {
        openTime = 11 * 60;
        closeTime = 17 * 60;
      } else if (day === 6) {
        openTime = 9 * 60;
        closeTime = 18 * 60;
      } else if (day === 5) {
        openTime = 10 * 60;
        closeTime = 20 * 60;
      } else {
        openTime = 10 * 60;
        closeTime = 19 * 60;
      }

      setIsOpen(currentTime >= openTime && currentTime < closeTime);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="visit" className="bg-cream/80 backdrop-blur-xl border-t border-cashmere">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          <Reveal>
            <div className="space-y-6">
              <h3 className="font-display text-4xl text-espresso">Triple 777</h3>
              <p className="text-base text-espresso/80 leading-relaxed">
                A bright, welcoming sanctuary for hair, nails, and esthetics in the heart of Abbotsford.
              </p>

              <div className="space-y-4 pt-4">
                <a
                  href={SITE.phoneTel}
                  className="flex items-center gap-3 text-base text-espresso hover:text-walnut transition-colors min-h-[48px]"
                >
                  <Phone className="w-5 h-5 text-walnut" aria-hidden="true" />
                  <span>Direct Studio Phone: {SITE.phoneDisplay}</span>
                </a>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://www.facebook.com/triple777salon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-base text-espresso hover:text-walnut transition-colors min-h-[48px]"
                  >
                    <span aria-hidden="true">✦</span>
                    <span>Visit Our Facebook Page</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.instagram.com/triple777salon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-base text-espresso hover:text-walnut transition-colors min-h-[48px]"
                  >
                    <span aria-hidden="true">✦</span>
                    <span>Visit Our Instagram Profile</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              <h4 className="text-xs uppercase tracking-[0.35em] text-espresso font-medium">
                Studio Hours
              </h4>

              <div className="space-y-3 text-base">
                <div className="flex gap-6 min-h-[40px]">
                  <span className="text-espresso/70 w-32">Mon – Thu</span>
                  <span className="text-espresso font-medium">10:00 AM – 7:00 PM</span>
                </div>

                <div className="flex gap-6 min-h-[40px] bg-taupe/30 border border-taupe px-4 py-3 rounded">
                  <span className="text-espresso/70 w-32">Fri</span>
                  <span className="text-espresso font-medium">10:00 AM – 8:00 PM</span>
                  <span className="text-[10px] uppercase tracking-wider text-walnut ml-auto">Late Hours</span>
                </div>

                <div className="flex gap-6 min-h-[40px] bg-taupe/30 border border-taupe px-4 py-3 rounded">
                  <span className="text-espresso/70 w-32">Sat</span>
                  <span className="text-espresso font-medium">10:00 AM – 8:00 PM</span>
                  <span className="text-[10px] uppercase tracking-wider text-walnut ml-auto">Late Hours</span>
                </div>

                <div className="flex gap-6 min-h-[40px]">
                  <span className="text-espresso/70 w-32">Sun</span>
                  <span className="text-espresso font-medium">11:00 AM – 5:00 PM</span>
                </div>
              </div>

              <div className="pt-6 flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full ${
                    isOpen ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-espresso">
                  {isOpen
                    ? "• We are open right now, welcome!"
                    : "• Studio closed • Our online booking engine is open 24/7"}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-6">
              <h4 className="text-xs uppercase tracking-[0.35em] text-espresso font-medium">
                Location & Access
              </h4>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-walnut shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-base text-espresso font-medium leading-relaxed">
                    32294 South Fraser Way, Unit 4, Abbotsford, BC V2T 1W9
                  </p>
                </div>

                <div className="flex gap-3 items-start bg-walnut/10 border border-walnut/20 rounded p-4">
                  <Clock className="w-5 h-5 text-walnut shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-espresso/85 leading-relaxed">
                    <strong className="text-espresso">Easy, flat storefront parking</strong> is explicitly designated for
                    our clients directly in front of our entrance door.
                  </p>
                </div>
              </div>

              <div className="border border-cashmere rounded overflow-hidden" style={{ minHeight: "200px" }}>
                <iframe
                  title="Triple 777 Hair & Esthetics location on Google Maps"
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=32294+South+Fraser+Way+Abbotsford+BC&zoom=15"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[30%] contrast-[1.05] brightness-[1.05]"
                  style={{ border: 0, minHeight: "200px" }}
                  allowFullScreen
                />
              </div>

              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-walnut hover:text-espresso transition-colors min-h-[48px]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="bg-cashmere/50">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
          <p className="text-xs text-espresso/50 tracking-wide text-center">
            Hair Salon Abbotsford • Permanent Hair Straightening South Fraser Way • Highlights & Esthetics Fraser Valley • Kiran Gill Mastery
          </p>
        </div>
      </div>

      <div className="border-t border-cashmere">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display text-2xl text-espresso">Triple 777</span>
          <span className="text-xs text-espresso/60">© {new Date().getFullYear()} Triple 777 Hair & Esthetics · Abbotsford BC</span>
        </div>
      </div>
    </footer>
  );
}
