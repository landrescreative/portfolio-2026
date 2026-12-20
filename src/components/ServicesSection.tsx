import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { ServiceVisual } from "@/components/ServiceVisual";

const SECTION_GRID_STYLE: CSSProperties = {
  backgroundImage: "linear-gradient(to right, rgba(13,13,13,0.045) 1px, transparent 1px)",
  backgroundSize: "96px 100%",
  maskImage: "radial-gradient(ellipse 85% 90% at 75% 25%, #000 15%, transparent 78%)",
  WebkitMaskImage: "radial-gradient(ellipse 85% 90% at 75% 25%, #000 15%, transparent 78%)",
};

const STAGE_SCRIM_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to bottom, rgba(11,11,13,0.78) 0%, rgba(11,11,13,0) 18%, rgba(11,11,13,0) 78%, rgba(11,11,13,0.82) 100%)",
};

const SCAN_STYLE: CSSProperties = {
  backgroundImage: "linear-gradient(to bottom, transparent, #ff4d00, transparent)",
};

export function ServicesSection() {
  const { t, lang } = useI18n();
  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const tabs = t.services.items;
  const active = tabs[activeIdx] ?? tabs[0];
  const en = lang === "en";
  const total = String(tabs.length).padStart(2, "0");

  // Pause the looping scene animations while the stage is off screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "160px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll-driven parallax: expose how far the section is through the viewport
  // as a CSS variable (--p). Layers inside every scene read it via --depth.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (reduced.matches) {
        el.style.setProperty("--p", "0.5");
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const raw = (vh - rect.top) / (vh + rect.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(4));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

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
    <section
      id="services"
      ref={sectionRef}
      style={{ "--p": 0.5 } as CSSProperties}
      className={`svc-root ${inView ? "" : "svc-idle"} relative my-32 scroll-mt-24 px-6 md:my-36`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={SECTION_GRID_STYLE}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="reveal mb-7 flex flex-col gap-3 border-b border-ink/15 pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-6">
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
          <p className="max-w-lg text-sm font-light leading-relaxed text-ink/75 md:text-right md:text-[15px]">
            {t.services.subtitle}
          </p>
        </div>

        <div
          className="reveal grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-6 xl:gap-8"
          style={{ transitionDelay: "90ms" }}
        >
          {/* Compact service index */}
          <div className="order-2 flex flex-col lg:order-none lg:col-span-4 lg:col-start-1 lg:row-start-1">
            <div
              role="group"
              aria-label={en ? "Choose a service" : "Elige un servicio"}
              className="border-t border-ink/15"
            >
              {tabs.map((item, idx) => {
                const isSelected = activeIdx === idx;
                const rowId = `service-row-${item.number}`;

                return (
                  <article key={item.number} className="border-b border-ink/15">
                    <h3 className="m-0">
                      <button
                        id={rowId}
                        type="button"
                        aria-pressed={isSelected}
                        aria-controls="service-detail"
                        onClick={() => setActiveIdx(idx)}
                        onKeyDown={(event) => handleRowKeyDown(event, idx)}
                        className={`group -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-2.5 rounded-xl px-3 py-3 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:bg-surface motion-reduce:transition-none sm:gap-3 sm:py-3.5 ${
                          isSelected ? "bg-surface/80" : "hover:bg-surface/45"
                        }`}
                      >
                        <span
                          className={`w-6 shrink-0 font-serif text-[1.22rem] italic leading-none transition-colors duration-300 motion-reduce:transition-none ${
                            isSelected ? "text-accent" : "text-ink/60 group-hover:text-ink/85"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`min-w-0 flex-1 font-serif text-[1.5rem] leading-[1.04] tracking-[-0.015em] transition-colors duration-300 motion-reduce:transition-none xl:text-[1.66rem] ${
                            isSelected ? "text-ink" : "text-ink/60 group-hover:text-ink/90"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="ml-auto flex h-5 w-6 shrink-0 items-end justify-end gap-[3px]"
                        >
                          {isSelected ? (
                            <>
                              <span
                                className="svc-eq-bar h-2 w-[2.5px] rounded-full bg-accent"
                                style={{ "--delay": "0ms" } as CSSProperties}
                              />
                              <span
                                className="svc-eq-bar h-[18px] w-[2.5px] rounded-full bg-accent"
                                style={{ "--delay": "160ms" } as CSSProperties}
                              />
                              <span
                                className="svc-eq-bar h-3 w-[2.5px] rounded-full bg-accent"
                                style={{ "--delay": "320ms" } as CSSProperties}
                              />
                            </>
                          ) : (
                            <span className="mb-1.5 size-1.5 rounded-full bg-ink/25 transition-colors duration-300 group-hover:bg-accent/70" />
                          )}
                        </span>
                      </button>
                    </h3>
                  </article>
                );
              })}
            </div>

            <div
              id="service-detail"
              role="region"
              aria-live="polite"
              aria-atomic="true"
              className="mt-5 rounded-2xl bg-surface/70 p-4 sm:p-5 lg:mt-6"
            >
              <div key={activeIdx} className="animate-service-detail">
                <p className="max-w-[36ch] text-[15px] leading-snug text-ink/85 sm:text-base">
                  {active.tagline}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/65">
                  {active.stack.map((tech, i) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {i > 0 ? (
                        <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
                      ) : null}
                      {tech}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          {/* Live visual stage */}
          <div className="order-1 lg:order-none lg:col-span-8 lg:col-start-5 lg:row-start-1">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.6rem] bg-[#0b0b0d] shadow-[0_34px_70px_-46px_rgba(13,13,13,0.6)] ring-1 ring-ink/10 sm:rounded-[1.9rem]">
              <div key={activeIdx} className="svc-scene animate-scene-in absolute inset-0">
                <ServiceVisual index={activeIdx} lang={lang} playing={inView} />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={STAGE_SCRIM_STYLE}
              />
              <span
                key={`scan-${activeIdx}`}
                aria-hidden="true"
                className="svc-scan pointer-events-none absolute inset-y-0 z-20 w-[2px]"
                style={SCAN_STYLE}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-canvas/80">
                    {en ? "Live" : "En vivo"}
                  </span>
                  <span className="hidden h-3 w-px bg-canvas/20 sm:block" />
                  <span className="hidden truncate font-serif text-[17px] italic leading-none text-canvas/90 sm:block">
                    {active.tab}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-canvas/70">
                    {active.number} / {total}
                  </span>
                  <span className="flex items-center gap-1">
                    {tabs.map((item, i) => (
                      <span
                        key={item.number}
                        className={`h-[3px] rounded-full transition-all duration-500 ${
                          i === activeIdx
                            ? "w-4 bg-accent"
                            : i < activeIdx
                              ? "w-1.5 bg-canvas/50"
                              : "w-1.5 bg-canvas/20"
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 px-4 pb-3.5 sm:px-5 sm:pb-4"
              >
                <span className="hidden items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-canvas/55 sm:inline-flex">
                  <span className="size-1.5 rounded-full bg-canvas/45" />
                  {en ? "Scroll-driven scene" : "Escena viva"}
                </span>
                <div className="ml-auto flex items-center gap-2.5">
                  <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.18em] text-canvas/60">
                    Scroll
                  </span>
                  <span className="relative h-[3px] w-16 overflow-hidden rounded-full bg-canvas/15 sm:w-24">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-accent"
                      style={{ width: "calc(var(--p, 0.5) * 100%)" }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
