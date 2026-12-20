import type { CSSProperties } from "react";
import { Check, Database, MessageCircle, Send } from "lucide-react";
import { imageSize } from "@/lib/image";

interface ServiceVisualProps {
  index: number;
  lang: "es" | "en";
  /** Square, small variant used by the compact bento tiles and mobile tabs. */
  compact?: boolean;
}

const GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(245,243,238,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.065) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
  maskImage: "radial-gradient(ellipse at center, #000 20%, transparent 86%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, #000 20%, transparent 86%)",
};

const CHANNELS = [
  { label: "WhatsApp", Icon: MessageCircle },
  { label: "Telegram", Icon: Send },
  { label: "CRM", Icon: Database },
];

function VisualBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={GRID_STYLE} />
  );
}

function StageImage({ src, className }: { src: string; className: string }) {
  return (
    <img
      src={src}
      alt=""
      {...imageSize(src)}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

function AgentsCompact({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0d] p-1.5">
      <VisualBackdrop />
      <div className="relative z-10 flex flex-col items-center gap-1">
        <span className="rounded-full border border-accent/60 bg-accent/10 px-2 py-1 font-sans text-[9px] font-semibold leading-none text-canvas">
          n8n
        </span>
        <span aria-hidden="true" className="h-1.5 w-px bg-canvas/25" />
        <span className="rounded-lg border border-canvas/15 bg-white/[0.045] px-2 py-1 font-sans text-[8px] font-medium leading-none text-canvas">
          {en ? "AI Agent" : "Agente IA"}
        </span>
        <span aria-hidden="true" className="h-1.5 w-px bg-canvas/25" />
        <div className="flex items-center gap-1">
          {CHANNELS.map(({ label, Icon }) => (
            <span
              key={label}
              title={label}
              className="grid size-4 place-items-center rounded-md border border-canvas/10 bg-canvas/[0.035] text-canvas/60"
            >
              <Icon className="size-2.5" strokeWidth={1.7} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgentsVisual({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";
  const inputs = ["Webhook", "Cron", "Email"];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0d] px-3 py-2.5">
      <VisualBackdrop />
      <div className="relative z-10 flex w-full max-w-[196px] flex-col items-center">
        <div className="grid w-full grid-cols-3 gap-1.5">
          {inputs.map((label) => (
            <span
              key={label}
              className="rounded-full border border-canvas/10 bg-canvas/[0.035] py-1.5 text-center font-sans text-[9px] font-medium leading-none text-canvas/55"
            >
              {label}
            </span>
          ))}
        </div>

        <span aria-hidden="true" className="h-2 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-accent/60 bg-accent/[0.08] px-3.5 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-sans text-[1.1rem] font-semibold leading-none tracking-tight text-canvas">
                n8n
              </span>
              <span className="font-mono text-[7.5px] font-medium uppercase tracking-[0.16em] text-accent/90">
                {en ? "Orchestration" : "Orquestación"}
              </span>
            </div>
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
          </div>
        </div>

        <span aria-hidden="true" className="h-2 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-canvas/15 bg-white/[0.04] px-3.5 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-[12.5px] font-medium leading-none text-canvas">
              {en ? "AI Agent" : "Agente IA"}
            </span>
            <span className="font-mono text-[7.5px] font-medium uppercase tracking-[0.1em] text-canvas/45">
              RAG · MCP
            </span>
          </div>
        </div>

        <span aria-hidden="true" className="h-2 w-px bg-canvas/20" />

        <div aria-hidden="true" className="relative h-2 w-2/3">
          <span className="absolute inset-x-0 top-0 h-px bg-canvas/20" />
          <span className="absolute bottom-0 left-0 h-2 w-px bg-canvas/20" />
          <span className="absolute bottom-0 right-0 h-2 w-px bg-canvas/20" />
          <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-canvas/20" />
        </div>

        <div className="grid w-full grid-cols-3 gap-1.5">
          {CHANNELS.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-1 rounded-lg border border-canvas/10 bg-canvas/[0.035] px-0.5 py-2"
            >
              <Icon className="size-2.5 shrink-0 text-canvas/50" strokeWidth={1.7} />
              <span className="font-sans text-[8.5px] font-medium leading-none text-canvas/70">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServersVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0d] p-1.5">
      <VisualBackdrop />
      <div className="relative z-10 flex w-[76%] max-w-[78px] flex-col gap-1">
        <div className="flex h-3 items-center justify-between rounded-md border border-accent/60 bg-accent/10 px-1.5">
          <span className="size-1 rounded-full bg-accent" />
          <span className="font-mono text-[6px] font-medium uppercase leading-none tracking-[0.1em] text-accent/90">
            SSL
          </span>
        </div>
        {["Web", "API", "n8n"].map((name) => (
          <div
            key={name}
            className="flex h-3 items-center gap-1 rounded-md border border-canvas/15 bg-white/[0.045] px-1.5"
          >
            <span className="size-1 rounded-full bg-canvas/35" />
            <span className="font-mono text-[6px] font-medium uppercase leading-none tracking-[0.08em] text-canvas/65">
              {name}
            </span>
          </div>
        ))}
        <div className="flex h-3 items-center justify-between rounded-md border border-canvas/10 bg-black/30 px-1.5">
          <span className="font-mono text-[5.5px] font-medium uppercase leading-none tracking-[0.08em] text-canvas/50">
            VPS
          </span>
          <Check className="size-2 text-accent" strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}

/**
 * Miniature visual for each service. Decorative: every card carries its title,
 * tagline and stack as real text next to it.
 */
export function ServiceVisual({ index, lang, compact = false }: ServiceVisualProps) {
  return (
    <div aria-hidden="true" className="h-full w-full">
      {index === 0 ? (
        <StageImage src="/uploads/naxine_browser_mockup_clean.webp" className="object-center" />
      ) : null}
      {index === 1 ? compact ? <AgentsCompact lang={lang} /> : <AgentsVisual lang={lang} /> : null}
      {index === 2 ? <ServersVisual /> : null}
      {index === 3 ? (
        <StageImage src="/uploads/art-of-flavors-mockup.webp" className="object-[center_45%]" />
      ) : null}
      {index === 4 ? (
        <StageImage src="/uploads/service-3d-motion-poster.webp" className="object-center" />
      ) : null}
    </div>
  );
}
