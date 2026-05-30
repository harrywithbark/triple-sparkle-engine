import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProofStrip } from "@/components/SocialProofStrip";
import { TeamProfiles } from "@/components/TeamProfiles";
import { StudioStory } from "@/components/StudioStory";
import { ServiceMenu } from "@/components/ServiceMenu";
import { PortfolioMarquee } from "@/components/PortfolioMarquee";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { ContactFooter } from "@/components/ContactFooter";
import { TrustBanner } from "@/components/TrustBanner";
import { MobileDock } from "@/components/MobileDock";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";
import { FirstVisitOffer } from "@/components/FirstVisitOffer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Triple 777 Hair & Esthetics — Abbotsford BC" },
      {
        name: "description",
        content:
          "Modern luxury hair, nails, and esthetics studio on South Fraser Way in Abbotsford. Book online with master stylists.",
      },
      { property: "og:title", content: "Triple 777 Hair & Esthetics" },
      {
        property: "og:description",
        content:
          "Premium hair, nails & esthetics in Abbotsford. Cut, colour, balayage, threading, facials, nail art.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-cream text-espresso min-h-screen pb-20 md:pb-0">
      <Navbar />
      <Hero />
      <SocialProofStrip />
      <TrustBanner />
      <TeamProfiles />
      <StudioStory />
      <ServiceMenu />
      <PortfolioMarquee />
      <Testimonials />
      <FAQ />
      <ContactFooter />
      <MobileDock />
      <WhatsAppFAB />
      <FirstVisitOffer />
    </main>
  );
}
