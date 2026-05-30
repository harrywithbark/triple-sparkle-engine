import { motion } from "framer-motion";
import { Phone, Calendar } from "lucide-react";
import heroImg from "@/assets/hero-salon.jpg";
import { SITE } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-onyx flex items-end md:items-center"
    >
      {/* Ken Burns backdrop */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Master stylist at Triple 777 Hair & Esthetics in Abbotsford"
          width={1536}
          height={1920}
          className="w-full h-full object-cover [animation:var(--animate-ken-burns)]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/70 to-onyx/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-24 pt-32 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="inline-flex items-center gap-2 border border-gold/40 bg-onyx/40 backdrop-blur px-4 py-1.5 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold">
            Abbotsford · South Fraser Way
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.95] text-ivory text-balance max-w-3xl">
          {["Where", "Precision", "Meets", "Glamour."].map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-2 mr-3">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay: 0.35 + i * 0.09, ease: EASE }}
              >
                {i === 1 || i === 3 ? <em className="not-italic text-gold">{w}</em> : w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
          className="mt-7 max-w-xl text-base md:text-lg text-ivory/75 text-pretty"
        >
          A modern luxury studio for hair, nails, and esthetics — crafted for
          the women of Abbotsford by stylists who treat every chair like a
          private appointment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
          className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-breathe inline-flex items-center justify-center gap-2 bg-gold text-onyx px-7 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-[oklch(0.88_0.13_88)] transition-colors"
          >
            <Calendar className="w-4 h-4" /> Book Online
          </a>
          <a
            href={SITE.phoneTel}
            className="inline-flex items-center justify-center gap-2 border border-ivory/30 text-ivory px-7 py-4 text-xs uppercase tracking-[0.25em] hover:border-gold hover:text-gold transition-colors"
          >
            <Phone className="w-4 h-4" /> Call {SITE.phoneDisplay}
          </a>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-ivory/40">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/80 to-transparent" />
      </div>
    </section>
  );
}
