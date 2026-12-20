import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { Boxes, Globe, PenTool, Server, Workflow } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ServiceVisual } from "@/components/ServiceVisual";

const SERVICE_ICONS = [Globe, Workflow, Server, PenTool, Boxes] as const;

const BENTO_SPANS = [
  "xl:col-span-6",
  "xl:col-span-6",
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-4",
] as const;

const SECTION_GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(245,243,238,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.045) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
  maskImage: "radial-gradient(125% 95% at 72% 0%, #000 18%, transparent 78%)",
  WebkitMaskImage: "radial-gradient(125% 95% at 72% 0%, #000 18%, transparent 78%)",
};

const SECTION_GLOW_STYLE: CSSProperties = {
  background:
    "radial-gradient(circle, rgba(255,90,20,0.18) 0%, rgba(255,77,0,0.05) 40%, transparent 72%)",
};

function ServiceChips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-canvas/10 bg-canvas/[0.045] px-2 py-1 font-sans text-[10.5px] font-medium leading-none text-canvas/70 transition-colors duration-300 group-hover:border-canvas/20 group-hover:text-canvas/85"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ServicesSection() {
  const { t, lang } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabs = t.services.items;
  const active = tabs[activeIdx] ?? tabs[0];
  const ActiveIcon = SERVICE_ICONS[activeIdx] ?? Globe;

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;

    if (next === null) return;
    event.preventDefault();
    setActiveIdx(next);
    document.getElementById(`service-tab-${tabs[next].number}`)?.focus();
  };

  return (
    <section
      id="services"
      className="relative my-32 overflow-hidden rounded-[min(3vw,40px)] border border-canvas/10 bg-ink px-5 py-10 text-canvas sm:px-8 md:my-36 md:px-12 md:py-12"
    >
      {/* Subtle technical grid + warm corner light, kept behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={SECTION_GRID_STYLE}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-[360px] rounded-full"
        style={SECTION_GLOW_STYLE}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="reveal mb-6 flex flex-col gap-2.5 border-b border-canvas/10 pb-4 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-5">
          <h2 className="font-serif text-[2.35rem] leading-[0.95] tracking-tight text-canvas sm:text-5xl md:text-[3.35rem]">
            {t.services.title}
          </h2>
          <p className="max-w-2xl text-[13.5px] font-light leading-relaxed text-canvas/60 md:text-[15px]">
            {t.services.subtitle}
          </p>
        </div>

        {/* Mobile / tablet / small laptop: icon tabs + compact detail card */}
        <div className="mx-auto w-full max-w-3xl xl:hidden">
          <div role="tablist" aria-label={t.services.title} className="grid grid-cols-5 gap-1.5">
            {tabs.map((item, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? Globe;
              const selected = activeIdx === idx;

              return (
                <button
                  key={item.number}
                  id={`service-tab-${item.number}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="service-tabpanel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
                    selected
                      ? "border-accent/60 bg-accent/10 text-canvas"
                      : "border-canvas/10 bg-canvas/[0.03] text-canvas/55 hover:border-canvas/25 hover:text-canvas/85"
                  }`}
                >
                  <span
                    className={`font-mono text-[9px] font-medium leading-none tracking-[0.12em] ${
                      selected ? "text-accent" : "text-canvas/35"
                    }`}
                  >
                    {item.number}
                  </span>
                  <Icon
                    className={`size-4 ${selected ? "text-accent" : "text-canvas/50"}`}
                    strokeWidth={1.7}
                  />
                  <span className="text-[10px] font-medium leading-none">{item.tab}</span>
                </button>
              );
            })}
          </div>

          <div
            id="service-tabpanel"
            role="tabpanel"
            aria-labelledby={`service-tab-${active.number}`}
            tabIndex={0}
            className="mt-3 rounded-[1.5rem] outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <div
              key={activeIdx}
              className="animate-visual-in flex gap-3 rounded-[1.5rem] border border-canvas/10 bg-[#111114] p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                    <ActiveIcon className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-[9.5px] font-medium tracking-[0.18em] text-accent/80">
                    {active.number}
                  </span>
                </div>
                <h3 className="mt-2 font-sans text-[19px] font-semibold leading-[1.15] tracking-[-0.02em] text-canvas">
                  {active.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-light leading-[1.5] text-canvas/65">
                  {active.tagline}
                </p>
                <div className="mt-3">
                  <ServiceChips stack={active.stack} />
                </div>
              </div>
              <div className="h-[92px] w-[92px] shrink-0 self-start overflow-hidden rounded-[1.15rem] border border-canvas/10 bg-[#0b0b0d]">
                <ServiceVisual index={activeIdx} lang={lang} compact />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: compact bento, all five services visible at once */}
        <div className="hidden xl:grid xl:grid-cols-12 xl:gap-4">
          {tabs.map((item, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? Globe;

            if (idx < 2) {
              return (
                <article
                  key={item.number}
                  className={`group relative flex min-h-[208px] overflow-hidden rounded-[1.75rem] border border-canvas/10 bg-[#111114] transition-colors duration-300 hover:border-accent/40 hover:bg-[#141317] ${BENTO_SPANS[idx]}`}
                >
                  <div className="relative z-10 flex min-w-0 flex-1 flex-col p-5 pr-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/50 group-hover:bg-accent/15">
                        <Icon className="size-4" strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-accent/80">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-3 font-sans text-[1.35rem] font-semibold leading-[1.1] tracking-[-0.02em] text-canvas">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[44ch] text-sm font-light leading-[1.55] text-canvas/65">
                      {item.tagline}
                    </p>
                    <div className="mt-auto pt-3.5">
                      <ServiceChips stack={item.stack} />
                    </div>
                  </div>
                  <div className="relative w-[42%] max-w-[232px] shrink-0">
                    <div className="absolute inset-y-3 right-3 left-0 overflow-hidden rounded-[1.2rem] border border-canvas/10 bg-[#0b0b0d]">
                      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                        <ServiceVisual index={idx} lang={lang} />
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.number}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-[1.5rem] border border-canvas/10 bg-[#111114] p-4 transition-colors duration-300 hover:border-accent/40 hover:bg-[#141317] ${BENTO_SPANS[idx]}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:border-accent/50 group-hover:bg-accent/15">
                      <Icon className="size-3.5" strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[9.5px] font-medium tracking-[0.18em] text-accent/75">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-[1.05rem] font-semibold leading-[1.15] tracking-[-0.02em] text-canvas">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-light leading-[1.5] text-canvas/60">
                    {item.tagline}
                  </p>
                  <div className="mt-2.5">
                    <ServiceChips stack={item.stack} />
                  </div>
                </div>
                <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[1.1rem] border border-canvas/10 bg-[#0b0b0d] transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                  <ServiceVisual index={idx} lang={lang} compact />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
