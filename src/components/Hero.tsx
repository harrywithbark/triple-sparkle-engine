import { motion } from "framer-motion";
import { Phone, Calendar } from "lucide-react";
import { SITE } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[90dvh] w-full bg-cream flex items-center"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cashmere/40 via-transparent to-taupe/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-24 md:py-32 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md border border-[#2D2825]/10 rounded-full px-4 py-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#2D2825] animate-pulse" />
          <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-espresso font-medium">
            Abbotsford's Trusted Salon Specialists · 37 Years Combined Mastery
          </span>
        </motion.div>

        <div>
          <h1 className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-[1.02] text-espresso text-balance max-w-4xl">
            {["Beautiful", "Style.", "Welcoming", "Care.", "Tailored For", "You."].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1 mr-3">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: EASE }}
                >
                  {i === 1 || i === 3 ? <em className="not-italic text-walnut">{w}</em> : w}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="max-w-2xl text-base md:text-lg text-espresso/80 leading-relaxed"
        >
          Welcome to a bright, peaceful hair and esthetics sanctuary on South Fraser Way.
          We specialize in expert color, signature permanent hair straightening, and precision
          esthetics, crafted lovingly by veteran master technicians Kiran Gill & Iadalia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
          className="flex flex-col sm:flex-row gap-4 pt-2"
        >
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-espresso text-cream px-8 py-5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-espresso-deep transition-all duration-300 min-h-[48px]"
          >
            <Calendar className="w-5 h-5" aria-hidden="true" />
            <span>Click Here to Book Online</span>
          </a>
          <a
            href={SITE.phoneTel}
            className="inline-flex items-center justify-center gap-3 border-2 border-espresso/30 bg-transparent text-espresso px-8 py-5 text-sm uppercase tracking-[0.2em] font-medium hover:bg-espresso/5 hover:border-espresso transition-all duration-300 min-h-[48px]"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            <span>Call Studio: {SITE.phoneDisplay}</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
          className="hidden md:flex items-center gap-3 pt-8 text-espresso/40"
        >
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll to explore</span>
          <div className="w-12 h-px bg-espresso/20" />
        </motion.div>
      </div>
    </section>
  );
}
