import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function WhatsAppFAB() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="md:hidden fixed bottom-20 right-6 z-40 flex items-center justify-center w-14 h-14 bg-emerald-600 rounded-full shadow-lg hover:bg-emerald-700 transition-colors"
    >
      <MessageCircle className="w-6 h-6 text-white" aria-hidden="true" />
    </a>
  );
}
