import { Phone, MapPin, Clock, Calendar } from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

export function ContactFooter() {
  return (
    <footer id="visit" className="bg-onyx text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-5">
          <span className="text-[10px] uppercase tracking-[0.35em] text-gold">Visit Us</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance leading-[1.02]">
            Step into the <em className="not-italic text-gold">lounge.</em>
          </h2>
          <p className="mt-6 text-ivory/70 max-w-md text-pretty">
            On South Fraser Way in the heart of Abbotsford. Stop by for a
            consultation, or book online and we'll have everything ready when
            you arrive.
          </p>

          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex gap-4">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                {SITE.address}
              </a>
            </li>
            <li className="flex gap-4">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <a href={SITE.phoneTel} className="hover:text-gold transition-colors">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-4">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div className="space-y-1">
                {SITE.hours.map((h) => (
                  <div key={h.day} className="flex gap-4">
                    <span className="text-ivory/60 w-24">{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </li>
          </ul>

          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-breathe mt-10 inline-flex items-center gap-2 bg-gold text-onyx px-7 py-4 text-xs uppercase tracking-[0.25em] hover:bg-[oklch(0.88_0.13_88)] transition-colors"
          >
            <Calendar className="w-4 h-4" /> Book Your Appointment
          </a>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.1}>
          <div className="border border-white/10 overflow-hidden h-[380px] md:h-full min-h-[380px]">
            <iframe
              title="Triple 777 Hair & Esthetics on Google Maps"
              src={SITE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale contrast-[1.1] brightness-75 invert hue-rotate-180"
              style={{ border: 0 }}
            />
          </div>
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-ivory/50">
          <span className="font-display text-gold text-lg normal-case tracking-tight">Triple 777</span>
          <span>© {new Date().getFullYear()} Triple 777 Hair &amp; Esthetics · Abbotsford BC</span>
        </div>
      </div>
    </footer>
  );
}
