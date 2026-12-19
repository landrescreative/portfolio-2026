import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { imageSize } from "@/lib/image";

interface ServiceVisualProps {
  index: number;
  lang: "es" | "en";
}

const GRID_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(245,243,238,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,243,238,0.055) 1px, transparent 1px)",
  backgroundSize: "42px 42px",
  maskImage: "radial-gradient(ellipse 72% 68% at 50% 50%, #000 18%, transparent 82%)",
  WebkitMaskImage: "radial-gradient(ellipse 72% 68% at 50% 50%, #000 18%, transparent 82%)",
};

const STAGE_IMAGE = "absolute inset-0 h-full w-full object-cover";

function VisualBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={GRID_STYLE} />
  );
}

function WebVisual() {
  return (
    <img
      src="/uploads/naxine_browser_mockup_clean.webp"
      alt=""
      {...imageSize("/uploads/naxine_browser_mockup_clean.webp")}
      loading="lazy"
      decoding="async"
      className={STAGE_IMAGE}
    />
  );
}

function DesignVisual() {
  return (
    <img
      src="/uploads/art-of-flavors-mockup.webp"
      alt=""
      {...imageSize("/uploads/art-of-flavors-mockup.webp")}
      loading="lazy"
      decoding="async"
      className={STAGE_IMAGE}
    />
  );
}

function MotionVisual() {
  return (
    <img
      src="/uploads/service-3d-motion-poster.webp"
      alt=""
      {...imageSize("/uploads/service-3d-motion-poster.webp")}
      loading="lazy"
      decoding="async"
      className={STAGE_IMAGE}
    />
  );
}

function AgentsVisual({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";
  const inputs = ["Webhook", "Cron", "Email"];
  const channels = ["WhatsApp", "Telegram", "CRM"];

  return (
    <div className="relative h-full w-full bg-[#0b0b0d]">
      <VisualBackdrop />
      <div className="relative flex h-full items-center justify-center px-8 py-10">
        <div className="flex w-full max-w-[330px] flex-col items-center">
          <div className="grid w-full grid-cols-3 gap-2">
            {inputs.map((label) => (
              <div
                key={label}
                className="rounded-full border border-canvas/10 bg-canvas/[0.035] px-2 py-1.5 text-center text-[10.5px] font-medium tracking-[0.03em] text-canvas/60"
              >
                {label}
              </div>
            ))}
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div className="w-full rounded-2xl border border-accent/55 bg-accent/[0.07] px-5 py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                  {en ? "Orchestration" : "Orquestación"}
                </div>
                <div className="mt-1.5 font-sans text-2xl font-semibold leading-none tracking-tight text-canvas">
                  n8n
                </div>
              </div>
              <span className="relative mt-1 flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
            </div>
            <p className="mt-2.5 text-xs font-light leading-relaxed text-canvas/55">
              {en ? "Workflows, retries and alerts" : "Flujos, reintentos y alertas"}
            </p>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div className="w-full rounded-2xl border border-canvas/15 bg-white/[0.035] px-5 py-4">
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-canvas/40">
              {en ? "Agent" : "Agente"}
            </div>
            <div className="mt-1.5 font-sans text-xl font-medium leading-none tracking-tight text-canvas">
              {en ? "AI Agent" : "Agente IA"}
            </div>
            <p className="mt-2.5 text-[11.5px] font-light leading-relaxed text-canvas/50">
              OpenAI · Claude · Gemini · RAG · MCP
            </p>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div aria-hidden="true" className="relative h-5 w-2/3">
            <span className="absolute inset-x-0 top-0 h-px bg-canvas/20" />
            <span className="absolute bottom-0 left-0 h-5 w-px bg-canvas/20" />
            <span className="absolute bottom-0 right-0 h-5 w-px bg-canvas/20" />
            <span className="absolute bottom-0 left-1/2 h-5 w-px -translate-x-1/2 bg-canvas/20" />
          </div>

          <div className="grid w-full grid-cols-3 gap-2">
            {channels.map((label) => (
              <div
                key={label}
                className="rounded-xl border border-canvas/15 bg-canvas/[0.03] px-2 py-2.5 text-center text-xs font-medium text-canvas/75"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServersVisual({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";

  return (
    <div className="relative h-full w-full bg-[#0b0b0d]">
      <VisualBackdrop />
      <div className="relative flex h-full items-center justify-center px-8 py-10">
        <div className="flex w-full max-w-[330px] flex-col items-center">
          <div className="flex items-center gap-2 rounded-full border border-canvas/15 bg-canvas/[0.035] px-3.5 py-1.5">
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-canvas/65">
              HTTPS · SSL
            </span>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div className="w-full rounded-2xl border border-canvas/15 bg-white/[0.035] px-5 py-4">
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-canvas/40">
              {en ? "Reverse proxy" : "Proxy inverso"}
            </div>
            <div className="mt-1.5 font-sans text-xl font-medium leading-none tracking-tight text-canvas">
              Traefik · Nginx
            </div>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div className="w-full rounded-2xl border border-accent/55 bg-accent/[0.07] p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                {en ? "Containers" : "Contenedores"}
              </span>
              <span className="text-[11px] font-light text-canvas/45">Coolify · Docker</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Web", "API", "n8n"].map((name) => (
                <div
                  key={name}
                  className="rounded-lg border border-canvas/10 bg-[#0f1014] py-2.5 text-center text-xs font-medium text-canvas/75"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-canvas/20" />

          <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-canvas/15 bg-white/[0.035] px-5 py-3.5">
            <div>
              <div className="font-sans text-[15px] font-medium leading-none tracking-tight text-canvas">
                VPS Linux
              </div>
              <div className="mt-1.5 text-[11px] font-light text-canvas/50">
                {en ? "Automated backups · Monitoring" : "Respaldos automáticos · Monitoreo"}
              </div>
            </div>
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-canvas/15 text-canvas/55">
              <Check className="size-3.5" strokeWidth={1.6} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Illustration for the active service in the desktop preview panel.
 * Decorative: the row accordion carries all the accessible copy.
 */
export function ServiceVisual({ index, lang }: ServiceVisualProps) {
  return (
    <div aria-hidden="true" className="h-full w-full">
      {index === 0 ? <WebVisual /> : null}
      {index === 1 ? <AgentsVisual lang={lang} /> : null}
      {index === 2 ? <ServersVisual lang={lang} /> : null}
      {index === 3 ? <DesignVisual /> : null}
      {index === 4 ? <MotionVisual /> : null}
    </div>
  );
}
