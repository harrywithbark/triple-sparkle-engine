import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Appointments are strongly recommended — especially weekends. Walk-ins are welcome when our chairs are open. Book online any time to lock in your preferred stylist and time.",
  },
  {
    q: "How early should I arrive?",
    a: "Plan to arrive about 5 minutes early so we can settle you in, offer you a drink, and start on time. Late arrivals over 15 minutes may be rescheduled.",
  },
  {
    q: "Do you do bridal & event styling?",
    a: "Yes — bridal hair, makeup, threading, and full pre-event packages are a specialty. Contact us at least 4–6 weeks ahead for wedding bookings.",
  },
  {
    q: "What's your cancellation policy?",
    a: "Please give us at least 24 hours' notice to reschedule. Late cancellations and no-shows may be subject to a 50% service fee.",
  },
  {
    q: "Do you take walk-ins for threading?",
    a: "Most days, yes. Brow and lip threading are quick — give us a call before you swing by and we'll let you know the wait.",
  },
  {
    q: "Is parking easy?",
    a: "Free parking right out front on South Fraser Way, plus accessible street and lot parking nearby.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-36 bg-onyx">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold">Good To Know</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-ivory text-balance">
              Questions, answered.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full py-5 md:py-6 flex items-center justify-between gap-6 text-left text-ivory hover:text-gold transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg md:text-xl">{f.q}</span>
                    {isOpen ? (
                      <Minus className="w-5 h-5 shrink-0 text-gold" />
                    ) : (
                      <Plus className="w-5 h-5 shrink-0" />
                    )}
                  </button>
                  <div
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-ivory/70 text-pretty pr-8">{f.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
