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
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4 bg-espresso/80 backdrop-blur-sm" onClick={close}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-cream border-2 border-walnut rounded-lg max-w-md w-full p-8 md:p-10 text-center shadow-2xl"
      >
        <button onClick={close} aria-label="Close" className="absolute top-4 right-4 text-espresso/60 hover:text-espresso min-h-[44px] min-w-[44px] flex items-center justify-center">
          <X className="w-5 h-5" />
        </button>
        <Sparkles className="w-8 h-8 text-walnut mx-auto" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-3 text-xs uppercase tracking-[0.35em] text-walnut font-medium">First Visit?</p>
        <h3 className="mt-3 font-display text-3xl md:text-4xl text-espresso text-balance">
          Enjoy <em className="not-italic text-walnut">10% off</em> your first service.
        </h3>
        <p className="mt-4 text-base text-espresso/75 leading-relaxed">
          Mention this site when you arrive. Available for new guests only.
        </p>
        <a
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
          className="mt-7 inline-flex items-center justify-center w-full gap-2 px-8 py-5 bg-espresso text-cream text-sm uppercase tracking-[0.2em] font-medium hover:bg-espresso-deep transition-colors min-h-[48px]"
        >
          Claim & Book Online
        </a>
        <button onClick={close} className="mt-4 text-sm uppercase tracking-[0.15em] text-espresso/50 hover:text-espresso transition-colors min-h-[44px]">
          Maybe later
        </button>
      </div>
    </div>
  );
}
