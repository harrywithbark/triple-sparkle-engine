import { Phone, Calendar, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export function MobileDock() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream/95 backdrop-blur-xl border-t border-cashmere pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3">
        <a
          href={SITE.phoneTel}
          className="flex flex-col items-center gap-2 py-4 text-espresso/85 active:bg-walnut/10 min-h-[64px]"
        >
          <Phone className="w-5 h-5 text-walnut" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.15em] font-medium">Call</span>
        </a>
        <a
          href={SITE.bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2 py-4 bg-espresso text-cream min-h-[64px]"
        >
          <Calendar className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.15em] font-semibold">Book</span>
        </a>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-2 py-4 text-espresso/85 active:bg-walnut/10 min-h-[64px]"
        >
          <MapPin className="w-5 h-5 text-walnut" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.15em] font-medium">Directions</span>
        </a>
      </div>
    </div>
  );
}
