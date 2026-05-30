import { useEffect, useState } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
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
          ? "bg-cream/95 backdrop-blur-xl border-b border-cashmere"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-1 group">
          <span className="font-display text-2xl md:text-3xl text-espresso leading-none">777</span>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-espresso/70">
            Triple · Hair & Esthetics
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.18em] text-espresso/80 hover:text-walnut transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.phoneTel}
            className="hidden sm:inline-flex items-center gap-2 text-sm text-espresso/80 hover:text-walnut transition-colors min-h-[40px]"
          >
            <Phone className="w-4 h-4" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 text-sm uppercase tracking-[0.18em] bg-espresso text-cream font-medium hover:bg-espresso-deep transition-colors min-h-[44px]"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Now</span>
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 text-espresso min-h-[48px]"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-cream/95 backdrop-blur-xl border-t border-cashmere">
          <nav className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base uppercase tracking-[0.2em] text-espresso/90 hover:text-walnut min-h-[48px] flex items-center"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-4 text-sm uppercase tracking-[0.2em] bg-espresso text-cream min-h-[48px]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Online</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
