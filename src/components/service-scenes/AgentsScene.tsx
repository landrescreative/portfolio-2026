import type { CSSProperties } from "react";
import { Database, MessageCircle, Send } from "lucide-react";

const depth = (d: number, extra: Record<string, string | number> = {}) =>
  ({ "--depth": d, ...extra }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const IN_1 = "M 144 147 C 176 147, 166 250, 196 250";
const IN_2 = "M 144 250 H 196";
const IN_3 = "M 144 353 C 176 353, 166 250, 196 250";
const MID = "M 308 250 H 386";
const OUT_1 = "M 556 250 C 600 250, 598 171, 642 171";
const OUT_2 = "M 556 250 H 642";
const OUT_3 = "M 556 250 C 600 250, 598 329, 642 329";

const WIRES = [IN_1, IN_2, IN_3, MID, OUT_1, OUT_2, OUT_3];

const INPUTS = [
  { label: "Webhook", cy: 147, color: "#8fb4ff" },
  { label: "Cron", cy: 250, color: "#ff7a33" },
  { label: "Email", cy: 353, color: "#e8c37a" },
];

const CHANNELS = [
  { label: "WhatsApp", cy: 171, Icon: MessageCircle },
  { label: "Telegram", cy: 250, Icon: Send },
  { label: "CRM", cy: 329, Icon: Database },
];

const PACKETS: Array<{ d: string; dur: number; delays: number[]; r?: number }> = [
  { d: IN_1, dur: 2.8, delays: [0, 1.4] },
  { d: IN_2, dur: 2.8, delays: [0.5, 1.9] },
  { d: IN_3, dur: 2.8, delays: [1, 2.4] },
  { d: MID, dur: 1.1, delays: [0, 0.55], r: 4.5 },
  { d: OUT_1, dur: 1.7, delays: [0.05, 0.9] },
  { d: OUT_2, dur: 1.7, delays: [0.25, 1.1] },
  { d: OUT_3, dur: 1.7, delays: [0.45, 1.3] },
];

/**
 * Service 02 — AI, agents & automation.
 * A living workflow: three triggers feed n8n, the agent answers and packets
 * fan out to WhatsApp, Telegram and the CRM. Decorative (aria-hidden).
 */
export function AgentsScene({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id="ai-glow-a" cx="58%" cy="50%" r="52%">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#ff4d00" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ai-glow-b" cx="94%" cy="88%" r="46%">
          <stop offset="0" stopColor="#66e0b0" stopOpacity="0.12" />
          <stop offset="1" stopColor="#66e0b0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ai-n8n" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c150c" />
          <stop offset="1" stopColor="#170e0b" />
        </linearGradient>
        <pattern id="ai-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 H 0 V 40"
            fill="none"
            stroke="#f5f3ee"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
        </pattern>
        <filter id="ai-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="16" floodColor="#ff4d00" floodOpacity="0.32" />
        </filter>
        <filter id="ai-soft-sm" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="#0b0b0d" />
      <rect width="800" height="500" fill="url(#ai-grid)" />
      <rect width="800" height="500" fill="url(#ai-glow-a)" />
      <rect width="800" height="500" fill="url(#ai-glow-b)" />

      {/* Background orbits */}
      <g className="svc-depth" style={depth(-20)}>
        <g className="svc-orbit" style={vars({ "--o": "471px 250px", "--dur": "54s" })}>
          <circle
            cx="471"
            cy="250"
            r="206"
            fill="none"
            stroke="rgba(245,243,238,0.07)"
            strokeWidth="1.2"
            strokeDasharray="2 10"
          />
          <circle
            cx="471"
            cy="250"
            r="146"
            fill="none"
            stroke="rgba(255,77,0,0.16)"
            strokeWidth="1"
            strokeDasharray="34 20 5 20"
          />
        </g>
      </g>

      <g className="svc-depth" style={depth(12)}>
        {/* Ripple pulses from the two hubs */}
        {[0, 1.7].map((delay) => (
          <circle
            key={`n8n-${delay}`}
            cx="252"
            cy="250"
            r="64"
            fill="none"
            stroke="rgba(255,106,42,0.3)"
            strokeWidth="1.2"
            className="svc-ping"
            style={
              {
                transformOrigin: "252px 250px",
                "--dur": "3.4s",
                "--delay": `${delay}s`,
              } as CSSProperties
            }
          />
        ))}
        {[0.8, 2.5].map((delay) => (
          <circle
            key={`agent-${delay}`}
            cx="471"
            cy="250"
            r="96"
            fill="none"
            stroke="rgba(255,106,42,0.22)"
            strokeWidth="1.2"
            className="svc-ping"
            style={
              {
                transformOrigin: "471px 250px",
                "--dur": "3.4s",
                "--delay": `${delay}s`,
              } as CSSProperties
            }
          />
        ))}

        {/* Column labels */}
        <text
          x="40"
          y="105"
          className="font-sans"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.2em"
          fill="rgba(245,243,238,0.45)"
        >
          {en ? "TRIGGERS" : "ENTRADAS"}
        </text>
        <text
          x="704"
          y="122"
          textAnchor="middle"
          className="font-sans"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="0.2em"
          fill="rgba(245,243,238,0.45)"
        >
          {en ? "CHANNELS" : "CANALES"}
        </text>

        {/* Static wires */}
        {WIRES.map((d) => (
          <path
            key={`base-${d}`}
            d={d}
            fill="none"
            stroke="rgba(245,243,238,0.2)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        {/* Animated flow overlay */}
        {WIRES.map((d) => (
          <path
            key={`flow-${d}`}
            d={d}
            fill="none"
            stroke="rgba(255,122,51,0.5)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeDasharray="5 10"
            className="svc-dash"
          />
        ))}

        {/* Packets moving through every wire */}
        {PACKETS.flatMap((path, pathIndex) =>
          path.delays.map((delay, packetIndex) => (
            <circle
              key={`${pathIndex}-${packetIndex}`}
              cx="0"
              cy="0"
              r={path.r ?? 4}
              fill="#ff8a4d"
              className="svc-packet"
              style={
                {
                  offsetPath: `path("${path.d}")`,
                  "--dur": `${path.dur}s`,
                  "--delay": `${delay}s`,
                  filter: "drop-shadow(0 0 6px rgba(255,77,0,0.9))",
                } as CSSProperties
              }
            />
          )),
        )}

        {/* Trigger chips */}
        {INPUTS.map((input, i) => (
          <g key={input.label} className="svc-rise" style={vars({ "--d": `${0.12 + i * 0.05}s` })}>
            <rect
              x="34"
              y={input.cy - 19}
              width="110"
              height="38"
              rx="19"
              fill="#12131c"
              stroke="rgba(245,243,238,0.16)"
            />
            <circle cx="55" cy={input.cy} r="3.5" fill={input.color} />
            <text
              x="67"
              y={input.cy + 5}
              className="font-sans"
              fontSize="14"
              fontWeight="500"
              fill="rgba(245,243,238,0.84)"
            >
              {input.label}
            </text>
          </g>
        ))}

        {/* n8n hub */}
        <g className="svc-rise" style={vars({ "--d": "0.06s" })} filter="url(#ai-soft)">
          <rect
            x="196"
            y="196"
            width="112"
            height="108"
            rx="28"
            fill="url(#ai-n8n)"
            stroke="#ff6a2a"
            strokeOpacity="0.82"
            strokeWidth="1.6"
          />
          <text
            x="252"
            y="248"
            textAnchor="middle"
            className="font-sans"
            fontSize="36"
            fontWeight="700"
            letterSpacing="-0.02em"
            fill="#f5f3ee"
          >
            n8n
          </text>
          <text
            x="252"
            y="272"
            textAnchor="middle"
            className="font-sans"
            fontSize="10"
            fontWeight="500"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.5)"
          >
            WORKFLOW
          </text>
        </g>

        {/* AI agent hub */}
        <g className="svc-rise" style={vars({ "--d": "0.12s" })} filter="url(#ai-soft-sm)">
          <rect
            x="386"
            y="162"
            width="170"
            height="176"
            rx="30"
            fill="rgba(255,77,0,0.07)"
            stroke="rgba(255,106,42,0.6)"
            strokeWidth="1.6"
          />
          <circle
            cx="471"
            cy="204"
            r="22"
            fill="rgba(255,77,0,0.2)"
            stroke="rgba(255,138,77,0.75)"
            strokeWidth="1.4"
            className="svc-breathe"
            style={{ transformOrigin: "471px 204px", "--dur": "3.2s" } as CSSProperties}
          />
          <g className="svc-orbit" style={vars({ "--o": "471px 204px", "--dur": "14s" })}>
            <circle
              cx="471"
              cy="204"
              r="31"
              fill="none"
              stroke="rgba(255,138,77,0.45)"
              strokeWidth="1.2"
              strokeDasharray="4 7"
            />
          </g>
          <path
            d="M 471 192 L 474.5 200.5 L 483 204 L 474.5 207.5 L 471 216 L 467.5 207.5 L 459 204 L 467.5 200.5 Z"
            fill="#ffb38f"
          />
          <text
            x="471"
            y="257"
            textAnchor="middle"
            className="font-sans"
            fontSize="21"
            fontWeight="600"
            fill="#f5f3ee"
          >
            {en ? "AI Agent" : "Agente IA"}
          </text>
          <text
            x="471"
            y="279"
            textAnchor="middle"
            className="font-sans"
            fontSize="10.5"
            fontWeight="500"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.58)"
          >
            RAG · MCP · TOOLS
          </text>
          <rect
            x="439"
            y="294"
            width="64"
            height="24"
            rx="12"
            fill="rgba(102,224,176,0.1)"
            stroke="rgba(102,224,176,0.45)"
          />
          <circle cx="453" cy="306" r="3" fill="#66e0b0" className="svc-blink" />
          <text
            x="462"
            y="310"
            className="font-mono"
            fontSize="10.5"
            fontWeight="600"
            fill="rgba(245,243,238,0.84)"
          >
            24/7
          </text>
        </g>

        {/* Output channels */}
        {CHANNELS.map(({ label, cy, Icon }, i) => (
          <g key={label} className="svc-rise" style={vars({ "--d": `${0.2 + i * 0.06}s` })}>
            <rect
              x="642"
              y={cy - 23}
              width="124"
              height="46"
              rx="23"
              fill="#12131c"
              stroke="rgba(245,243,238,0.16)"
            />
            <Icon x={657} y={cy - 9} size={18} strokeWidth={1.8} color="rgba(245,243,238,0.76)" />
            <text
              x="684"
              y={cy + 5}
              className="font-sans"
              fontSize="14"
              fontWeight="500"
              fill="rgba(245,243,238,0.85)"
            >
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
