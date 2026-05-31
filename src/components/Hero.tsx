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
      {/* Subtle warm underlay - simplified from gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-espresso/[0.02]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-24 md:py-36 space-y-8">
        {/* Trust badge - strengthened contrast */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="inline-flex items-center gap-2.5 bg-espresso/[0.06] backdrop-blur-sm border border-walnut/30 rounded-full px-5 py-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-walnut animate-pulse" />
          <span className="text-xs md:text-sm uppercase tracking-[0.25em] text-espresso font-semibold">
            Abbotsford&apos;s Trusted Salon · 37 Years Mastery
          </span>
        </motion.div>

        {/* Headline - bolder typography with unified accent */}
        <div>
          <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.95] text-espresso text-balance max-w-4xl font-medium">
            {["Beautiful", "Style.", "Welcoming", "Care.", "Tailored For", "You."].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-2 mr-3 md:mr-4">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: EASE }}
                >
                  {i === 5 ? (
                    <em className="not-italic text-walnut relative">
                      {w}
                      <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-walnut/40" aria-hidden="true" />
                    </em>
                  ) : (
                    w
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Subheading - stronger contrast */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: EASE }}
          className="max-w-2xl text-base md:text-lg text-espresso leading-7 md:leading-8"
        >
          Welcome to a bright, peaceful hair and esthetics sanctuary on South Fraser Way.
          We specialize in expert color, signature permanent hair straightening, and precision
          esthetics—crafted by veteran master technicians Kiran Gill & Iadalia.
        </motion.p>

        {/* CTAs - refined button hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: EASE }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 pt-4"
        >
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-espresso text-cream px-8 py-5 text-sm uppercase tracking-[0.2em] font-semibold hover:bg-espresso-deep transition-all duration-300 min-h-[52px] border-l-[3px] border-walnut"
          >
            <Calendar className="w-5 h-5 transition-transform group-hover:scale-110" aria-hidden="true" />
            <span>Book Online</span>
          </a>
          <a
            href={SITE.phoneTel}
            className="group inline-flex items-center justify-center gap-3 border-2 border-walnut bg-walnut/[0.06] text-espresso px-8 py-5 text-sm uppercase tracking-[0.2em] font-semibold hover:bg-walnut/15 hover:border-walnut transition-all duration-300 min-h-[52px]"
          >
            <Phone className="w-5 h-5 transition-transform group-hover:scale-110" aria-hidden="true" />
            <span>Call: {SITE.phoneDisplay}</span>
          </a>
        </motion.div>

        {/* Scroll indicator - improved visibility */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.25, ease: EASE }}
          className="hidden md:flex items-center gap-4 pt-10 text-espresso/60"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] font-medium">Scroll to explore</span>
          <div className="w-16 h-px bg-walnut/40" />
        </motion.div>
      </div>
    </section>
  );
}
