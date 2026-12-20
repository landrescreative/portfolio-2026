import type { CSSProperties } from "react";

const depth = (d: number, extra: Record<string, string | number> = {}) =>
  ({ "--depth": d, ...extra }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const LINK_TLS = "M 310 118 V 140";
const LINK_PROXY = "M 310 208 V 228";
const LINK_HOST = "M 310 334 V 360";

const CONTAINERS = ["web", "api", "n8n"];

const ECG =
  "M 590 408 H 606 L 614 392 L 624 418 L 634 402 H 650 L 658 408 H 690 L 698 390 L 708 416 L 718 404 H 748";

/**
 * Service 03 — Servers & infrastructure.
 * A request falls through the real stack (SSL, proxy, containers, VPS) while
 * the terminal confirms the deploy and the monitor keeps a pulse. Decorative.
 */
export function ServersScene({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id="srv-glow-a" cx="18%" cy="88%" r="56%">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.24" />
          <stop offset="0.6" stopColor="#ff4d00" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="srv-glow-b" cx="88%" cy="10%" r="52%">
          <stop offset="0" stopColor="#8fb4ff" stopOpacity="0.17" />
          <stop offset="1" stopColor="#8fb4ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="srv-glow-c" cx="66%" cy="20%" r="26%">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <pattern id="srv-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 H 0 V 40"
            fill="none"
            stroke="#f5f3ee"
            strokeOpacity="0.055"
            strokeWidth="1"
          />
        </pattern>
        <filter id="srv-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.48" />
        </filter>
        <filter id="srv-glow" x="-40%" y="-80%" width="180%" height="260%">
          <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#ff4d00" floodOpacity="0.3" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="#0b0b0d" />
      <rect width="800" height="500" fill="url(#srv-grid)" />
      <rect width="800" height="500" fill="url(#srv-glow-a)" />
      <rect width="800" height="500" fill="url(#srv-glow-b)" />
      <rect width="800" height="500" fill="url(#srv-glow-c)" />

      {/* Large slow orbit behind the stack */}
      <g className="svc-depth" style={depth(-20)}>
        <g className="svc-orbit" style={vars({ "--o": "360px 252px", "--dur": "56s" })}>
          <circle
            cx="360"
            cy="252"
            r="240"
            fill="none"
            stroke="rgba(245,243,238,0.07)"
            strokeWidth="1.2"
            strokeDasharray="2 10"
          />
          <circle
            cx="360"
            cy="252"
            r="196"
            fill="none"
            stroke="rgba(255,77,0,0.15)"
            strokeWidth="1"
            strokeDasharray="52 28 6 28"
          />
        </g>
      </g>

      {/* Request path: SSL pill, proxy, containers, VPS */}
      <g className="svc-depth" style={depth(10)}>
        {[LINK_TLS, LINK_PROXY, LINK_HOST].map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="rgba(245,243,238,0.24)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        {[LINK_TLS, LINK_PROXY, LINK_HOST].flatMap((d, linkIndex) =>
          [0, 0.32, 0.64].map((delay, packetIndex) => (
            <circle
              key={`${linkIndex}-${packetIndex}`}
              cx="0"
              cy="0"
              r="3.2"
              fill="#ff8a4d"
              className="svc-packet"
              style={
                {
                  offsetPath: `path("${d}")`,
                  "--dur": "0.95s",
                  "--delay": `${delay + linkIndex * 0.18}s`,
                  filter: "drop-shadow(0 0 6px rgba(255,77,0,0.95))",
                } as CSSProperties
              }
            />
          )),
        )}

        {/* HTTPS pill */}
        <g className="svc-rise" style={vars({ "--d": "0.06s" })} filter="url(#srv-glow)">
          <rect
            x="214"
            y="78"
            width="192"
            height="40"
            rx="20"
            fill="rgba(255,77,0,0.1)"
            stroke="rgba(255,106,42,0.65)"
            strokeWidth="1.3"
          />
          <rect
            x="246"
            y="94"
            width="12"
            height="9"
            rx="2"
            fill="none"
            stroke="#ff9a5e"
            strokeWidth="1.5"
          />
          <path
            d="M 249 94 v -3 a 3 3 0 0 1 6 0 v 3"
            fill="none"
            stroke="#ff9a5e"
            strokeWidth="1.5"
          />
          <text
            x="270"
            y="103"
            className="font-sans"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.1em"
            fill="#f5f3ee"
          >
            HTTPS · SSL
          </text>
        </g>

        {/* Reverse proxy */}
        <g className="svc-rise" style={vars({ "--d": "0.12s" })}>
          <rect
            x="140"
            y="140"
            width="340"
            height="68"
            rx="18"
            fill="#12131b"
            stroke="rgba(245,243,238,0.15)"
          />
          <rect
            x="158"
            y="156"
            width="36"
            height="36"
            rx="10"
            fill="rgba(245,243,238,0.05)"
            stroke="rgba(245,243,238,0.1)"
          />
          <circle cx="171" cy="168" r="3" fill="#ff7a33" />
          <circle cx="183" cy="181" r="3" fill="#8fb4ff" />
          <path
            d="M 174 168 H 179 Q 183 168 183 173 V 177"
            fill="none"
            stroke="rgba(245,243,238,0.45)"
            strokeWidth="1.4"
          />
          <text x="208" y="171" className="font-sans" fontSize="21" fontWeight="500" fill="#f5f3ee">
            Traefik · Nginx
          </text>
          <text x="208" y="192" className="font-sans" fontSize="12" fill="rgba(245,243,238,0.6)">
            {en ? "Reverse proxy · 443" : "Proxy inverso · 443"}
          </text>
          <circle cx="454" cy="172" r="4" fill="#66e0b0" className="svc-blink" />
          <text
            x="454"
            y="194"
            textAnchor="end"
            className="font-mono"
            fontSize="9.5"
            fill="rgba(245,243,238,0.45)"
          >
            TLS 1.3
          </text>
        </g>

        {/* Containers */}
        <g className="svc-rise" style={vars({ "--d": "0.18s" })}>
          <rect
            x="86"
            y="228"
            width="448"
            height="106"
            rx="22"
            fill="rgba(255,77,0,0.065)"
            stroke="rgba(255,106,42,0.52)"
            strokeWidth="1.4"
          />
          <text
            x="108"
            y="252"
            className="font-sans"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="0.2em"
            fill="rgba(255,154,94,0.92)"
          >
            DOCKER · COOLIFY
          </text>
          <text
            x="512"
            y="252"
            textAnchor="end"
            className="font-mono"
            fontSize="10"
            fill="rgba(102,224,176,0.9)"
          >
            3/3 running
          </text>
          {CONTAINERS.map((name, i) => {
            const x = 104 + i * 142;
            return (
              <g key={name}>
                <rect
                  x={x}
                  y="266"
                  width="128"
                  height="52"
                  rx="12"
                  fill="#0f1016"
                  stroke="rgba(245,243,238,0.11)"
                />
                <text
                  x={x + 16}
                  y="291"
                  className="font-mono"
                  fontSize="15"
                  fontWeight="500"
                  fill="rgba(245,243,238,0.88)"
                >
                  {name}
                </text>
                <circle
                  cx={x + 106}
                  cy="286"
                  r="3.5"
                  fill="#66e0b0"
                  className="svc-blink"
                  style={{ "--delay": `${i * 0.45}s` } as CSSProperties}
                />
                <rect
                  x={x + 16}
                  y="302"
                  width="96"
                  height="3.5"
                  rx="1.75"
                  fill="rgba(245,243,238,0.1)"
                />
                <rect
                  x={x + 16}
                  y="302"
                  width="96"
                  height="3.5"
                  rx="1.75"
                  fill="#ff6a2a"
                  className="svc-load"
                  style={
                    {
                      transformOrigin: `${x + 16}px 303.75px`,
                      "--dur": `${2.2 + i * 0.4}s`,
                      "--delay": `${i * 0.3}s`,
                    } as CSSProperties
                  }
                />
              </g>
            );
          })}
        </g>

        {/* VPS */}
        <g className="svc-rise" style={vars({ "--d": "0.24s" })}>
          <rect
            x="140"
            y="360"
            width="340"
            height="72"
            rx="18"
            fill="#12131b"
            stroke="rgba(245,243,238,0.15)"
          />
          <rect
            x="158"
            y="372"
            width="36"
            height="15"
            rx="4"
            fill="rgba(245,243,238,0.05)"
            stroke="rgba(245,243,238,0.14)"
          />
          <rect
            x="158"
            y="391"
            width="36"
            height="15"
            rx="4"
            fill="rgba(245,243,238,0.05)"
            stroke="rgba(245,243,238,0.14)"
          />
          <circle cx="167" cy="379.5" r="2.2" fill="#66e0b0" />
          <circle cx="167" cy="398.5" r="2.2" fill="#ff7a33" />
          <rect x="177" y="378" width="10" height="3" rx="1.5" fill="rgba(245,243,238,0.28)" />
          <rect x="177" y="397" width="10" height="3" rx="1.5" fill="rgba(245,243,238,0.28)" />
          <text x="208" y="388" className="font-sans" fontSize="21" fontWeight="500" fill="#f5f3ee">
            VPS Linux
          </text>
          <text x="208" y="409" className="font-sans" fontSize="12" fill="rgba(245,243,238,0.6)">
            {en ? "Automated backups · Monitoring" : "Respaldos automáticos · Monitoreo"}
          </text>
          {[0, 0.5, 1].map((delay, i) => (
            <circle
              key={delay}
              cx={440 + i * 14}
              cy="381"
              r="3.2"
              fill={i === 1 ? "#ff7a33" : i === 0 ? "#66e0b0" : "#8fb4ff"}
              className="svc-blink"
              style={{ "--delay": `${delay}s` } as CSSProperties}
            />
          ))}
        </g>
      </g>

      {/* Right column: shield, terminal and monitor */}
      <g className="svc-depth" style={depth(-18)}>
        <g className="svc-rise" style={vars({ "--d": "0.16s" })} filter="url(#srv-glow)">
          <circle
            cx="668"
            cy="128"
            r="42"
            fill="rgba(255,77,0,0.08)"
            stroke="rgba(255,106,42,0.5)"
            strokeWidth="1.4"
          />
          <g
            className="svc-orbit"
            style={vars({ "--o": "668px 128px", "--dur": "22s", "--dir": "reverse" })}
          >
            <circle
              cx="668"
              cy="128"
              r="52"
              fill="none"
              stroke="rgba(255,138,77,0.4)"
              strokeWidth="1.2"
              strokeDasharray="3 8"
            />
          </g>
          <path
            d="M 668 106 L 686 113 V 128 C 686 140, 677 148, 668 152 C 659 148, 650 140, 650 128 V 113 Z"
            fill="rgba(255,77,0,0.22)"
            stroke="#ff9a5e"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M 659 129 l 6 6 l 12 -13"
            fill="none"
            stroke="#f5f3ee"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g className="svc-rise" style={vars({ "--d": "0.22s" })} filter="url(#srv-shadow)">
          <rect
            x="574"
            y="196"
            width="190"
            height="136"
            rx="16"
            fill="rgba(15,16,22,0.96)"
            stroke="rgba(245,243,238,0.15)"
          />
          <circle cx="590" cy="213" r="3" fill="#ff4d00" />
          <circle cx="602" cy="213" r="3" fill="rgba(245,243,238,0.22)" />
          <circle cx="614" cy="213" r="3" fill="rgba(245,243,238,0.22)" />
          <line x1="574" y1="224" x2="764" y2="224" stroke="rgba(245,243,238,0.07)" />
          <text x="588" y="246" className="font-mono" fontSize="11.5" fill="rgba(245,243,238,0.86)">
            <tspan fill="#ff8a4d">$</tspan> deploy --prod
          </text>
          <text x="588" y="266" className="font-mono" fontSize="11.5" fill="rgba(245,243,238,0.8)">
            <tspan fill="#66e0b0">✓</tspan> ssl ok
          </text>
          <text x="588" y="286" className="font-mono" fontSize="11.5" fill="rgba(245,243,238,0.8)">
            <tspan fill="#66e0b0">✓</tspan> containers up
          </text>
          <text x="588" y="306" className="font-mono" fontSize="11.5" fill="rgba(245,243,238,0.8)">
            <tspan fill="#66e0b0">✓</tspan> backup 03:30
          </text>
          <rect
            x="698"
            y="297"
            width="5.5"
            height="10.5"
            rx="1"
            fill="#ff7a33"
            className="svc-caret"
          />
        </g>

        <g className="svc-rise" style={vars({ "--d": "0.28s" })} filter="url(#srv-shadow)">
          <rect
            x="574"
            y="350"
            width="190"
            height="82"
            rx="16"
            fill="rgba(15,16,22,0.96)"
            stroke="rgba(245,243,238,0.15)"
          />
          <text
            x="590"
            y="371"
            className="font-mono"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.48)"
          >
            MONITOR
          </text>
          <circle cx="748" cy="368" r="3" fill="#66e0b0" className="svc-blink" />
          <path
            d={ECG}
            fill="none"
            stroke="rgba(102,224,176,0.25)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ECG}
            pathLength={1}
            fill="none"
            stroke="#66e0b0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0.24 0.76"
            className="svc-ecg"
          />
        </g>
      </g>
    </svg>
  );
}
