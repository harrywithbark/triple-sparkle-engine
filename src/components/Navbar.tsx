import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const links = [
  { label: "Team",      href: "#team" },
  { label: "Studio",    href: "#studio" },
  { label: "Services",  href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Visit",     href: "#visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-onyx/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-1 group">
          <span className="font-display text-2xl md:text-3xl text-gold leading-none">777</span>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-ivory/70">
            Triple · Hair &amp; Esthetics
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.18em] text-ivory/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneTel}
            className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory/80 hover:text-gold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" /> {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-5 py-2.5 text-xs uppercase tracking-[0.2em] bg-gold text-onyx font-medium hover:bg-[oklch(0.88_0.13_88)] transition-colors"
          >
            Book Now
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 text-ivory"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-onyx/95 backdrop-blur-xl border-t border-white/10 animate-fade-in">
          <nav className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base uppercase tracking-[0.2em] text-ivory/90"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.2em] bg-gold text-onyx"
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
