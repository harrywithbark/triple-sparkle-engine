import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function WhatsAppFAB() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed z-40 right-4 md:right-6 bottom-[88px] md:bottom-6 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-black/40 cta-breathe"
    >
      <MessageCircle className="w-6 h-6" fill="currentColor" />
    </a>
  );
}
