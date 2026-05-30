import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

const KEY = "t777_offer_seen";

export function FirstVisitOffer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => setOpen(true), 12000);
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem(KEY)) setOpen(true);
    };
    document.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const close = () => {
    sessionStorage.setItem(KEY, "1");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={close}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-onyx border border-gold/40 max-w-md w-full p-8 md:p-10 text-center animate-scale-in"
      >
        <button onClick={close} aria-label="Close" className="absolute top-3 right-3 text-ivory/60 hover:text-ivory">
          <X className="w-5 h-5" />
        </button>
        <Sparkles className="w-7 h-7 text-gold mx-auto" strokeWidth={1.25} />
        <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-gold">First Visit?</p>
        <h3 className="mt-3 font-display text-3xl md:text-4xl text-ivory text-balance">
          Enjoy <em className="not-italic text-gold">10% off</em> your first service.
        </h3>
        <p className="mt-4 text-sm text-ivory/70">
          Mention this site when you arrive. Available for new guests only.
        </p>
        <a
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className="mt-7 inline-flex items-center justify-center w-full px-7 py-4 bg-gold text-onyx text-xs uppercase tracking-[0.25em] font-medium hover:bg-[oklch(0.88_0.13_88)]"
        >
          Claim &amp; Book
        </a>
        <button onClick={close} className="mt-3 text-xs uppercase tracking-[0.2em] text-ivory/50 hover:text-ivory">
          Maybe later
        </button>
      </div>
    </div>
  );
}
