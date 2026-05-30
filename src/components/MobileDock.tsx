import { Phone, Calendar, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export function MobileDock() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-onyx/95 backdrop-blur-xl border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3">
        <a href={SITE.phoneTel} className="flex flex-col items-center gap-1 py-3 text-ivory/85 active:bg-white/5">
          <Phone className="w-5 h-5 text-gold" />
          <span className="text-[10px] uppercase tracking-[0.2em]">Call</span>
        </a>
        <a
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-3 bg-gold text-onyx"
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Book</span>
        </a>
        <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 text-ivory/85 active:bg-white/5">
          <MapPin className="w-5 h-5 text-gold" />
          <span className="text-[10px] uppercase tracking-[0.2em]">Directions</span>
        </a>
      </div>
    </div>
  );
}
