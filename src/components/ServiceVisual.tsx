import type { CSSProperties } from "react";
import { Check, Database, MessageCircle, Send } from "lucide-react";
import { imageSize } from "@/lib/image";

interface ServiceVisualProps {
  index: number;
  lang: "es" | "en";
  /** "plate" fills the editorial figure; "compact" is the 92px mobile inset. */
  variant?: "plate" | "compact";
}

const GRID_BASE = {
  backgroundImage:
    "linear-gradient(to right, rgba(245,243,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.06) 1px, transparent 1px)",
  maskImage: "radial-gradient(ellipse at center, #000 20%, transparent 86%)",
  WebkitMaskImage: "radial-gradient(ellipse at center, #000 20%, transparent 86%)",
} satisfies CSSProperties;

const PLATE_GRID_STYLE: CSSProperties = { ...GRID_BASE, backgroundSize: "34px 34px" };
const COMPACT_GRID_STYLE: CSSProperties = { ...GRID_BASE, backgroundSize: "22px 22px" };

const CHANNELS = [
  { label: "WhatsApp", Icon: MessageCircle },
  { label: "Telegram", Icon: Send },
  { label: "CRM", Icon: Database },
];

function VisualBackdrop({ plate = false }: { plate?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={plate ? PLATE_GRID_STYLE : COMPACT_GRID_STYLE}
    />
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

function AgentsPlate({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";
  const inputs = ["Webhook", "Cron", "Email"];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0d] px-6 py-6">
      <VisualBackdrop plate />
      <div className="relative z-10 flex w-full max-w-[312px] flex-col items-center">
        <div className="grid w-full grid-cols-3 gap-2">
          {inputs.map((label) => (
            <span
              key={label}
              className="rounded-full border border-canvas/10 bg-canvas/[0.035] py-2 text-center font-sans text-[11px] font-medium leading-none text-canvas/60"
            >
              {label}
            </span>
          ))}
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-accent/60 bg-accent/[0.08] px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-sans text-[1.65rem] font-semibold leading-none tracking-tight text-canvas">
                n8n
              </span>
              <span className="font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-accent/90">
                {en ? "Orchestration" : "Orquestación"}
              </span>
            </div>
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
          </div>
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-canvas/15 bg-white/[0.04] px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-[17px] font-medium leading-none text-canvas">
              {en ? "AI Agent" : "Agente IA"}
            </span>
            <span className="font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-canvas/50">
              RAG · MCP
            </span>
          </div>
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div aria-hidden="true" className="relative h-3 w-2/3">
          <span className="absolute inset-x-0 top-0 h-px bg-canvas/20" />
          <span className="absolute bottom-0 left-0 h-3 w-px bg-canvas/20" />
          <span className="absolute bottom-0 right-0 h-3 w-px bg-canvas/20" />
          <span className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-canvas/20" />
        </div>

        <div className="grid w-full grid-cols-3 gap-2">
          {CHANNELS.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-canvas/10 bg-canvas/[0.035] px-1.5 py-2.5"
            >
              <Icon className="size-3 shrink-0 text-canvas/50" strokeWidth={1.7} />
              <span className="font-sans text-[11px] font-medium leading-none text-canvas/75">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServersCompact() {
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

function ServersPlate({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0b0d] px-6 py-6">
      <VisualBackdrop plate />
      <div className="relative z-10 flex w-full max-w-[322px] flex-col items-center">
        <div className="flex items-center gap-2 rounded-full border border-canvas/15 bg-canvas/[0.035] px-4 py-1.5">
          <span className="size-1.5 rounded-full bg-accent" />
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-canvas/70">
            HTTPS · SSL
          </span>
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-canvas/15 bg-white/[0.04] px-5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-canvas/45">
              {en ? "Reverse proxy" : "Proxy inverso"}
            </span>
            <span className="font-sans text-[10px] font-medium text-canvas/45">443</span>
          </div>
          <div className="mt-1.5 font-sans text-[19px] font-medium leading-none tracking-tight text-canvas">
            Traefik · Nginx
          </div>
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div className="w-full rounded-2xl border border-accent/60 bg-accent/[0.08] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-accent">
              {en ? "Containers" : "Contenedores"}
            </span>
            <span className="font-sans text-[11px] font-medium text-canvas/55">
              Coolify · Docker
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Web", "API", "n8n"].map((name) => (
              <div
                key={name}
                className="rounded-lg border border-canvas/10 bg-[#0f1014] py-2.5 text-center font-sans text-xs font-medium text-canvas/75"
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        <span aria-hidden="true" className="h-3 w-px bg-canvas/20" />

        <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-canvas/15 bg-white/[0.04] px-5 py-3">
          <div>
            <div className="font-sans text-[15px] font-medium leading-none tracking-tight text-canvas">
              VPS Linux
            </div>
            <div className="mt-1.5 font-sans text-[11px] font-light leading-none text-canvas/55">
              {en ? "Automated backups · Monitoring" : "Respaldos automáticos · Monitoreo"}
            </div>
          </div>
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-canvas/15 text-canvas/60">
            <Check className="size-3.5" strokeWidth={1.6} />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Illustration for the active service: a large editorial plate on desktop and a
 * small inset for the mobile index. Decorative; the service copy lives in the list.
 */
export function ServiceVisual({ index, lang, variant = "plate" }: ServiceVisualProps) {
  const compact = variant === "compact";

  return (
    <div aria-hidden="true" className="h-full w-full">
      {index === 0 ? (
        <StageImage src="/uploads/next-era-cover.webp" className="object-center" />
      ) : null}
      {index === 1 ? compact ? <AgentsCompact lang={lang} /> : <AgentsPlate lang={lang} /> : null}
      {index === 2 ? compact ? <ServersCompact /> : <ServersPlate lang={lang} /> : null}
      {index === 3 ? (
        <StageImage src="/uploads/art-of-flavors-mockup.webp" className="object-[center_45%]" />
      ) : null}
      {index === 4 ? (
        <StageImage src="/uploads/service-3d-motion-poster.webp" className="object-center" />
      ) : null}
    </div>
  );
}
