import "./service-scenes/scenes.css";
import { WebScene } from "./service-scenes/WebScene";
import { AgentsScene } from "./service-scenes/AgentsScene";
import { ServersScene } from "./service-scenes/ServersScene";
import { DesignScene } from "./service-scenes/DesignScene";
import { MotionScene } from "./service-scenes/MotionScene";

interface ServiceVisualProps {
  index: number;
  lang: "es" | "en";
  /** The stage pauses its loops while it is off screen. */
  playing?: boolean;
}

/**
 * Animated scene for the active service. Purely decorative (the stage is
 * aria-hidden); every service title, tagline and stack lives in the list.
 */
export function ServiceVisual({ index, lang, playing = true }: ServiceVisualProps) {
  return (
    <div aria-hidden="true" className="relative h-full w-full overflow-hidden bg-[#0b0b0d]">
      {index === 0 ? <WebScene /> : null}
      {index === 1 ? <AgentsScene lang={lang} /> : null}
      {index === 2 ? <ServersScene lang={lang} /> : null}
      {index === 3 ? <DesignScene lang={lang} /> : null}
      {index === 4 ? <MotionScene lang={lang} playing={playing} /> : null}
    </div>
  );
}
