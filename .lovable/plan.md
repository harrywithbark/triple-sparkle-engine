# Triple 777 Hair & Esthetics — Landing Page Build Plan

## Scope
Pure frontend, no backend, no SEO schemas, no booking integration beyond external deep-links. Mobile-first luxury salon landing page built in TanStack Start with Framer Motion animations and AI-generated visual assets.

## Design Direction
"Midnight Onyx & Champagne Gold Luxury Lounge"
- Canvas: Deep Midnight Onyx (#111111) ↔ Warm Luxury Ivory (#FFFDF9)
- Accents: Champagne Gold (#D4AF37), Rose Gold (#E2B4B7)
- Typography: Editorial serif for headings (Lora/Garamond family), clean body
- Motion: Custom cubic-bezier `[0.16, 1, 0.3, 1]` easing throughout

## Architecture
- Framework: TanStack Start v1 (already initialized)
- Styling: Tailwind CSS v4 with custom design tokens in `src/styles.css`
- Animation: Framer Motion (install), CSS keyframes for marquee
- Images: AI-generated via `generate_image`, saved to `src/assets/`
- Icons: Lucide React (already available)

## File Plan

### 1. Design System — `src/styles.css`
- Redefine `:root` tokens for Midnight Onyx / Champagne Gold palette
- Add custom easing curve as CSS variables
- Add keyframes: Ken Burns, marquee-left, marquee-right, fade-up, slide-down
- Add breathing pulse animation for CTAs

### 2. Component Library
Create focused components in `src/components/`:

| Component | Purpose |
|-----------|---------|
| `Navbar.tsx` | Fixed glassmorphic nav, scroll-aware background, mobile hamburger |
| `Hero.tsx` | 100dvh hero with Ken Burns backdrop, clip-path headline, dual CTAs |
| `SocialProofStrip.tsx` | Infinite horizontal scrolling trust strip (Dusty Rose bg) |
| `TeamProfiles.tsx` | 2-column team cards with gold borders, tag clouds |
| `StudioStory.tsx` | Asymmetrical 2-col: narrative left, salon photo right |
| `ServiceMenu.tsx` | 3-column hair / nails / esthetics categories on warm ivory bg |
| `PortfolioMarquee.tsx` | Dual-row infinite scroll (opposite directions), touch-pause |
| `TrustBanner.tsx` | Social proof block with Facebook link |
| `ContactFooter.tsx` | 3-column: brand / hours / location + dark Google Maps embed |
| `MobileDock.tsx` | Persistent bottom conversion bar (mobile only) |
| `WhatsAppFAB.tsx` | Floating WhatsApp button with pulse (mobile: 80px above dock) |

### 3. Images to Generate
All AI-generated, saved to `src/assets/`:

| Asset | Prompt |
|-------|--------|
| `hero-salon.jpg` | "Cinematic slow-motion close-ups of a master hair stylist applying foils for highlights, precision scissor trimming on deep rich dark hair, and stunning nail art application. Warm, glamorous lighting with rich dark background tones." |
| `kiran-portrait.png` | "Professional headshot of a confident South Asian woman stylist smiling warmly inside a luxury modern salon. Elegant attire, warm natural lighting, high-end editorial headshot style." |
| `iadalia-portrait.png` | "Professional headshot of a friendly, experienced female stylist smiling warmly inside an upscale salon environment. Soft studio backlighting, premium editorial portfolio look." |
| `salon-interior.jpg` | "Warm, inviting upscale salon interior view focusing on comfortable styling chairs, gleaming mirrors reflecting warm lighting, clean modern counters, and a welcoming premium atmosphere. Luxury aesthetic." |
| `portfolio-1.jpg` through `portfolio-6.jpg` | "Authentic, high-fidelity before-and-after transformations of South Asian and diverse local salon clients. Vibrant, rich dark hair tones with golden highlights, silky smooth permanent hair straightening results, perfectly clean eyebrow threading lines, and pristine acrylic nail art designs. Raw, real camera captures under high-quality salon lighting." |

### 4. Route — `src/routes/index.tsx`
- Wire all sections in order with scroll-triggered fade-up wrappers
- Head meta: title "Triple 777 Hair & Esthetics | Abbotsford Salon"
- Description: "Premium hair, nails, and esthetics salon on South Fraser Way, Abbotsford."

### 5. Animation Specs
| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero backdrop | Ken Burns scale 100%→105%, 15s infinite | Load |
| Trust pill badge | slide-down y:-20px→0, opacity 0→1, 0.8s, 0.2s delay | Load |
| Headline | Clip-path overflow reveal, words roll up from bottom, 0.4s delay | Load |
| Body copy + CTAs | fade-up y:30px→0, stagger 0.15s per block | Load |
| Below-fold sections | fade-up `once: true, margin: "-100px"` | Scroll |
| Gold CTA buttons | Infinite breathing pulse (scale 1→1.03, 2s ease-in-out) | Always |
| Portfolio marquee row 1 | translateX 0→-50%, 30s linear infinite | Always |
| Portfolio marquee row 2 | translateX -50%→0, 30s linear infinite | Always |
| Marquee | `animation-play-state: paused` on touch | Touch |

### 6. Key Links (Hardcoded)
| Label | URL |
|-------|-----|
| Call | `tel:+16047444777` |
| Book Online | `https://triple777salon.square.site/` |
| Facebook | (user to provide, or omit if unknown) |
| Instagram | (user to provide, or omit if unknown) |
| WhatsApp | `https://wa.me/16047444777?text=Hi%20Triple%20777%20Salon!%20I%27d%20like%20to%20inquire%20about%20booking%20an%20appointment.` |
| Address | `https://www.google.com/maps/search/?api=1&query=32294+South+Fraser+Way+Abbotsford+BC` |

## Suggested Improvements (Over Brief)
1. **FAQ Section** — Address booking fears, treatment questions, pricing transparency before the Square link.
2. **Pricing Teaser** — Even ranges (e.g. "Haircuts from $35") reduce click-hesitation on the booking link.
3. **Loyalty CTA** — "Follow us on Instagram" with a real feed embed or grid increases return visits.
4. **First-Visit Offer** — A subtle "Mention this site for 10% off your first visit" can dramatically lift first-time bookings.

## Execution Order
1. Install `framer-motion` via bun
2. Update `src/styles.css` with custom tokens + keyframes
3. Generate all images (parallel calls)
4. Build components top-to-bottom: Navbar → Hero → SocialProofStrip → Team → Story → Services → Portfolio → Trust → Footer → Mobile overlays
5. Wire into `src/routes/index.tsx`
6. QA on mobile viewport + desktop
