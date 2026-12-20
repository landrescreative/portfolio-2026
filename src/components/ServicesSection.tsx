import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ServiceVisual } from "@/components/ServiceVisual";

const SECTION_GRID_STYLE: CSSProperties = {
  backgroundImage: "linear-gradient(to right, rgba(13,13,13,0.045) 1px, transparent 1px)",
  backgroundSize: "96px 100%",
  maskImage: "radial-gradient(ellipse 85% 90% at 75% 25%, #000 15%, transparent 78%)",
  WebkitMaskImage: "radial-gradient(ellipse 85% 90% at 75% 25%, #000 15%, transparent 78%)",
};

export function ServicesSection() {
  const { t, lang } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabs = t.services.items;
  const active = tabs[activeIdx] ?? tabs[0];

  const handleRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;

    if (next === null) return;
    event.preventDefault();
    setActiveIdx(next);
    document.getElementById(`service-row-${tabs[next].number}`)?.focus();
  };

  return (
    <section id="services" className="relative my-32 scroll-mt-24 px-6 md:my-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={SECTION_GRID_STYLE}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="reveal mb-7 flex flex-col gap-4 border-b border-ink/15 pb-6 md:mb-9 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-7">
          <div className="flex items-start gap-2.5">
            <h2 className="font-serif text-[3.35rem] leading-[0.84] tracking-[-0.03em] text-ink sm:text-7xl md:text-[5.3rem]">
              {t.services.title}
            </h2>
            <span
              aria-hidden="true"
              className="mt-1 font-serif text-2xl italic leading-none text-accent md:mt-1.5 md:text-3xl"
            >
              ✦
            </span>
          </div>
          <p className="max-w-lg text-sm font-light leading-relaxed text-ink/70 md:text-right md:text-[15px]">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="border-t border-ink/15 lg:col-span-7">
            {tabs.map((item, idx) => {
              const isSelected = activeIdx === idx;
              const rowId = `service-row-${item.number}`;
              const detailId = `service-detail-${item.number}`;

              return (
                <article key={item.number} className="border-b border-ink/15">
                  <h3 className="m-0">
                    <button
                      id={rowId}
                      type="button"
                      aria-expanded={isSelected}
                      aria-controls={detailId}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(event) => handleRowKeyDown(event, idx)}
                      className="group grid w-full grid-cols-[1.8rem_1fr_auto] items-center gap-2.5 rounded-sm py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas sm:grid-cols-[2.6rem_1fr_auto] sm:gap-4 sm:py-4"
                    >
                      <span
                        className={`font-serif text-2xl italic leading-none transition-colors duration-300 motion-reduce:transition-none ${
                          isSelected ? "text-accent" : "text-ink/55 group-hover:text-accent"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-serif text-[1.55rem] leading-[1.03] tracking-[-0.02em] transition-colors duration-300 motion-reduce:transition-none sm:text-[2rem] lg:text-[2.15rem] xl:text-[2.35rem] ${
                          isSelected ? "text-ink" : "text-ink/55 group-hover:text-ink/85"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300 motion-reduce:transition-none sm:size-8 ${
                          isSelected
                            ? "border-accent bg-accent text-canvas"
                            : "border-ink/15 text-ink/45 group-hover:border-ink/40 group-hover:text-ink"
                        }`}
                      >
                        <ArrowRight
                          className={`size-3.5 transition-transform duration-300 motion-reduce:transition-none sm:size-4 ${
                            isSelected ? "rotate-90" : "group-hover:translate-x-0.5"
                          }`}
                          strokeWidth={1.7}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={detailId}
                    role="region"
                    aria-labelledby={rowId}
                    aria-hidden={!isSelected}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex items-start gap-4 pb-5 pr-2 sm:gap-6 sm:pb-6 lg:pl-[3.6rem] lg:pr-8">
                        <div className="min-w-0 flex-1">
                          <p className="max-w-[48ch] text-[15px] font-light leading-relaxed text-ink/75 sm:text-base">
                            {item.tagline}
                          </p>
                          <p className="mt-3 font-sans text-[10.5px] font-medium uppercase leading-relaxed tracking-[0.14em] text-ink/60">
                            {item.stack.join(" · ")}
                          </p>
                        </div>
                        <div className="h-[92px] w-[92px] shrink-0 overflow-hidden rounded-xl border border-ink/15 bg-[#0b0b0d] lg:hidden">
                          <ServiceVisual index={idx} lang={lang} variant="compact" />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <figure className="sticky top-28 hidden self-start lg:col-span-5 lg:block">
            <div className="rounded-[1.75rem] border border-ink/15 bg-surface/60 p-2.5 shadow-[0_20px_50px_-36px_rgba(13,13,13,0.4)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#0b0b0d]">
                <div key={activeIdx} className="animate-visual-in h-full w-full">
                  <ServiceVisual index={activeIdx} lang={lang} variant="plate" />
                </div>
              </div>
            </div>
            <figcaption className="mt-3.5 flex items-center justify-between gap-4 px-1">
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/60">
                {lang === "en" ? "Plate" : "Lámina"} {active.number} /{" "}
                {String(tabs.length).padStart(2, "0")}
              </span>
              <span className="font-serif text-lg italic leading-none text-ink/65">
                {active.tab}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
