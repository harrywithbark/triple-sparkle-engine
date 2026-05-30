import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";
import { Reveal } from "./Reveal";

const rowA = [p1, p4, p5, p6];
const rowB = [p2, p3, p6, p1];

function Row({ imgs, dir }: { imgs: string[]; dir: "left" | "right" }) {
  const cls = dir === "left" ? "marquee-left" : "marquee-right";
  return (
    <div className="overflow-hidden">
      <div className={`flex gap-4 md:gap-6 marquee-track ${cls} will-change-transform`}>
        {[...imgs, ...imgs, ...imgs].map((src, i) => (
          <div key={i} className="shrink-0 w-[62vw] sm:w-[42vw] md:w-[28vw] lg:w-[22vw] aspect-[4/5] overflow-hidden border border-cashmere rounded-lg">
            <img
              src={src}
              alt="Triple 777 client transformation"
              width={1024}
              height={1280}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioMarquee() {
  return (
    <section id="portfolio" className="py-24 md:py-36 bg-cashmere/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-14">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.35em] text-walnut font-medium">Recent Work</span>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-espresso text-balance">
                A portfolio you can <em className="not-italic text-walnut">scroll through.</em>
              </h2>
            </div>
            <p className="text-base text-espresso/65 max-w-sm">
              Real clients. Real transformations. Hover or touch to pause.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="space-y-4 md:space-y-6">
        <Row imgs={rowA} dir="left" />
        <Row imgs={rowB} dir="right" />
      </div>
    </section>
  );
}
