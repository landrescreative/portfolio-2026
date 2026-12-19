import { useState } from "react";
import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ServiceVisual } from "@/components/ServiceVisual";

export function ServicesSection() {
  const { t, lang } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="services"
      className="my-24 rounded-[min(3vw,40px)] border border-canvas/10 bg-ink px-6 py-14 text-canvas md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header: serif title like the rest of the editorial sections */}
        <div className="reveal mb-8 flex flex-col gap-5 border-b border-canvas/10 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-16 md:pb-8">
          <h2 className="font-serif text-5xl leading-[0.95] tracking-tight text-canvas sm:text-6xl md:text-7xl">
            {t.services.title}
          </h2>
          <p className="max-w-md text-base font-light leading-relaxed text-canvas/65 md:text-lg">
            {t.services.subtitle}
          </p>
        </div>

        {/* Compact service list + one sober visual for the active service */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="border-t border-canvas/10 lg:col-span-7">
            {t.services.items.map((item, idx) => {
              const isSelected = activeIdx === idx;
              const triggerId = `service-trigger-${item.number}`;
              const panelId = `service-panel-${item.number}`;

              return (
                <div key={item.number} className="border-b border-canvas/10">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isSelected}
                      aria-controls={panelId}
                      onClick={() => setActiveIdx(idx)}
                      className="group flex w-full items-center gap-3 rounded-lg py-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink sm:gap-5 sm:py-6"
                    >
                      <span
                        className={`w-7 shrink-0 font-mono text-[11px] font-medium tracking-[0.14em] transition-colors duration-300 motion-reduce:transition-none ${
                          isSelected ? "text-accent" : "text-canvas/40 group-hover:text-canvas/65"
                        }`}
                      >
                        [{item.number}]
                      </span>
                      <span
                        className={`min-w-0 flex-1 font-sans text-[17px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-300 motion-reduce:transition-none sm:text-2xl md:text-[1.6rem] ${
                          isSelected ? "text-canvas" : "text-canvas/60 group-hover:text-canvas/90"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-6 shrink-0 place-items-center rounded-full border transition-all duration-300 motion-reduce:transition-none sm:size-7 ${
                          isSelected
                            ? "border-accent/60 bg-accent/10 text-accent"
                            : "border-canvas/15 text-canvas/45 group-hover:border-canvas/30 group-hover:text-canvas/70"
                        }`}
                      >
                        <Plus
                          className={`size-3.5 transition-transform duration-300 motion-reduce:transition-none ${
                            isSelected ? "rotate-45" : ""
                          }`}
                          strokeWidth={1.6}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isSelected}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="max-w-[56ch] pb-6 pl-10 pr-2 sm:pb-7 sm:pl-12">
                        <p className="text-[15px] font-medium leading-snug text-accent">
                          {item.tagline}
                        </p>
                        <p className="mt-2 text-[15px] font-light leading-relaxed text-canvas/70">
                          {item.description}
                        </p>
                        <p className="mt-4 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-canvas/50">
                          {item.stack}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop-only visual: no duplicated title, subtitle or CTA over it */}
          <div className="sticky top-28 hidden self-start lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[2rem] border border-canvas/10 bg-[#0b0b0d]">
              <div className="relative aspect-square w-full overflow-hidden">
                <div key={activeIdx} className="animate-visual-in h-full w-full">
                  <ServiceVisual index={activeIdx} lang={lang} />
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-canvas/10 px-7 py-5">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-canvas/40">
                  Fig. {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(t.services.items.length).padStart(2, "0")}
                </span>
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  {t.services.items.map((item, idx) => (
                    <span
                      key={item.number}
                      className={`h-1 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                        idx === activeIdx ? "w-6 bg-accent" : "w-3 bg-canvas/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
