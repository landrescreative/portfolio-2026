import type { CSSProperties } from "react";

const depth = (d: number, extra: Record<string, string | number> = {}) =>
  ({ "--depth": d, ...extra }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

const CURSOR_PATH =
  "M 232 162 C 300 150, 338 196, 334 248 C 331 288, 300 306, 296 348 C 292 388, 302 420, 352 422 C 420 424, 446 384, 438 334 C 430 286, 382 268, 334 248 C 310 236, 270 216, 232 162 Z";

const CARD_COLORS = [
  { fill: "#ff4d00", tint: "rgba(255,77,0,0.12)" },
  { fill: "#2fae83", tint: "rgba(47,174,131,0.14)" },
  { fill: "#5b7fe0", tint: "rgba(91,127,224,0.13)" },
];

/**
 * Service 04 — UI/UX & product design.
 * A real artboard being assembled inside a design tool, with a live cursor,
 * tokens and the shipped Art of Flavors site floating above the canvas.
 * Decorative (aria-hidden).
 */
export function DesignScene({ lang }: { lang: "es" | "en" }) {
  const en = lang === "en";
  const headline = en ? ["Design that", "converts."] : ["Diseño que", "convierte."];
  const cta = en ? "Start" : "Empezar";

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id="ux-glow-a" cx="10%" cy="10%" r="58%">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#ff4d00" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ux-glow-b" cx="90%" cy="92%" r="52%">
          <stop offset="0" stopColor="#8fb4ff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#8fb4ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ux-sun" cx="38%" cy="32%" r="76%">
          <stop offset="0" stopColor="#ffb38f" />
          <stop offset="0.55" stopColor="#ff4d00" />
          <stop offset="1" stopColor="#c53a00" />
        </radialGradient>
        <pattern id="ux-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#f5f3ee" fillOpacity="0.09" />
        </pattern>
        <pattern id="ux-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 H 0 V 32"
            fill="none"
            stroke="#f5f3ee"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        </pattern>
        <clipPath id="ux-window-clip">
          <rect x="36" y="80" width="466" height="352" rx="22" />
        </clipPath>
        <clipPath id="ux-artboard-clip">
          <rect x="62" y="138" width="300" height="268" rx="14" />
        </clipPath>
        <clipPath id="ux-preview-clip">
          <rect x="324" y="312" width="204" height="116" rx="10" />
        </clipPath>
        <filter id="ux-shadow" x="-30%" y="-30%" width="160%" height="175%">
          <feDropShadow dx="0" dy="16" stdDeviation="13" floodColor="#000000" floodOpacity="0.5" />
        </filter>
        <filter id="ux-artboard-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.34" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="#0b0b0d" />
      <rect width="800" height="500" fill="url(#ux-dots)" />
      <rect width="800" height="500" fill="url(#ux-glow-a)" />
      <rect width="800" height="500" fill="url(#ux-glow-b)" />

      {/* Slow orbit ring behind the canvas */}
      <g className="svc-depth" style={depth(-20)}>
        <g className="svc-orbit" style={vars({ "--o": "420px 280px", "--dur": "58s" })}>
          <circle
            cx="420"
            cy="280"
            r="252"
            fill="none"
            stroke="rgba(245,243,238,0.07)"
            strokeWidth="1.2"
            strokeDasharray="2 10"
          />
          <circle
            cx="420"
            cy="280"
            r="208"
            fill="none"
            stroke="rgba(255,77,0,0.14)"
            strokeWidth="1"
            strokeDasharray="44 24 5 24"
          />
        </g>
      </g>

      {/* Design tool window with the artboard being built */}
      <g className="svc-depth" style={depth(-6)}>
        <g className="svc-rise" style={vars({ "--d": "0.04s" })} filter="url(#ux-shadow)">
          <rect
            x="36"
            y="80"
            width="466"
            height="352"
            rx="22"
            fill="#101117"
            stroke="rgba(245,243,238,0.15)"
          />
          <g clipPath="url(#ux-window-clip)">
            <path
              d="M 36 102 a 22 22 0 0 1 22 -22 h 422 a 22 22 0 0 1 22 22 v 16 h -466 z"
              fill="#171820"
            />
            <rect x="37" y="118" width="464" height="313" fill="#0c0d12" />
            <rect x="38" y="118" width="462" height="312" fill="url(#ux-grid)" />
          </g>
          <circle cx="58" cy="99" r="3.5" fill="#ff4d00" />
          <circle cx="72" cy="99" r="3.5" fill="rgba(245,243,238,0.22)" />
          <circle cx="86" cy="99" r="3.5" fill="rgba(245,243,238,0.22)" />
          <rect x="106" y="89" width="104" height="20" rx="10" fill="rgba(245,243,238,0.05)" />
          <text
            x="158"
            y="103"
            textAnchor="middle"
            className="font-mono"
            fontSize="10"
            fill="rgba(245,243,238,0.5)"
          >
            landing · hero
          </text>
          <rect
            x="354"
            y="90"
            width="18"
            height="18"
            rx="5"
            fill="rgba(245,243,238,0.06)"
            stroke="rgba(245,243,238,0.1)"
          />
          <rect
            x="378"
            y="90"
            width="18"
            height="18"
            rx="5"
            fill="rgba(255,77,0,0.2)"
            stroke="rgba(255,106,42,0.6)"
          />
          <rect
            x="402"
            y="90"
            width="18"
            height="18"
            rx="5"
            fill="rgba(245,243,238,0.06)"
            stroke="rgba(245,243,238,0.1)"
          />
          <path
            d="M 365 102 l 4 -7 l 4 3 l 4 -5"
            fill="none"
            stroke="rgba(245,243,238,0.4)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="486"
            y="104"
            textAnchor="end"
            className="font-mono"
            fontSize="10"
            fill="rgba(245,243,238,0.42)"
          >
            100%
          </text>

          {/* Artboard */}
          <g clipPath="url(#ux-artboard-clip)">
            <rect
              x="62"
              y="138"
              width="300"
              height="268"
              rx="14"
              fill="#f5f3ee"
              filter="url(#ux-artboard-shadow)"
            />
            <circle cx="80" cy="158" r="4" fill="#ff4d00" />
            <rect x="90" y="155.5" width="24" height="5" rx="2.5" fill="rgba(13,13,13,0.75)" />
            <rect x="120" y="155.5" width="16" height="5" rx="2.5" fill="rgba(13,13,13,0.2)" />
            <rect x="270" y="156" width="20" height="4" rx="2" fill="rgba(13,13,13,0.35)" />
            <rect x="296" y="156" width="18" height="4" rx="2" fill="rgba(13,13,13,0.35)" />
            <rect x="320" y="156" width="14" height="4" rx="2" fill="rgba(13,13,13,0.35)" />

            <text
              x="80"
              y="208"
              className="font-serif"
              fontSize="30"
              letterSpacing="-0.02em"
              fill="#14120f"
            >
              {headline[0]}
            </text>
            <text
              x="80"
              y="234"
              className="font-serif"
              fontSize="30"
              letterSpacing="-0.02em"
              fill="#14120f"
            >
              {headline[1]}
            </text>
            <rect x="80" y="245" width="132" height="4" rx="2" fill="rgba(13,13,13,0.26)" />
            <rect x="80" y="253" width="96" height="4" rx="2" fill="rgba(13,13,13,0.14)" />

            <rect x="80" y="265" width="86" height="24" rx="12" fill="#ff4d00" />
            <text
              x="121"
              y="281"
              textAnchor="middle"
              className="font-sans"
              fontSize="10.5"
              fontWeight="600"
              fill="#f5f3ee"
            >
              {cta}
            </text>
            <path
              d="M 144 277 h 10 m -4 -4 l 4 4 l -4 4"
              fill="none"
              stroke="#f5f3ee"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Hero visual */}
            <rect x="240" y="186" width="100" height="94" rx="12" fill="#15110e" />
            <circle cx="290" cy="229" r="26" fill="url(#ux-sun)" />
            <path d="M 254 211 q 11 -11 22 -4 q -9 11 -22 4 z" fill="#66e0b0" fillOpacity="0.82" />
            <path d="M 320 200 l 2 5 l 5 2 l -5 2 l -2 5 l -2 -5 l -5 -2 l 5 -2 z" fill="#ffb38f" />
            <rect x="252" y="260" width="76" height="3" rx="1.5" fill="rgba(245,243,238,0.35)" />
            <rect x="264" y="267" width="52" height="2.5" rx="1.25" fill="rgba(245,243,238,0.2)" />

            {/* Feature cards */}
            {CARD_COLORS.map(({ fill, tint }, i) => {
              const x = 80 + i * 92;
              return (
                <g key={fill} className="svc-rise" style={vars({ "--d": `${0.22 + i * 0.07}s` })}>
                  <rect
                    x={x}
                    y="314"
                    width="80"
                    height="70"
                    rx="10"
                    fill="#fbfaf7"
                    stroke="rgba(13,13,13,0.08)"
                  />
                  <rect x={x + 10} y="324" width="18" height="18" rx="6" fill={tint} />
                  <circle cx={x + 19} cy="333" r="4" fill={fill} />
                  <rect
                    x={x + 10}
                    y="350"
                    width="42"
                    height="4.5"
                    rx="2.25"
                    fill="rgba(13,13,13,0.72)"
                  />
                  <rect
                    x={x + 10}
                    y="359"
                    width="28"
                    height="3.5"
                    rx="1.75"
                    fill="rgba(13,13,13,0.24)"
                  />
                </g>
              );
            })}
          </g>
          <rect
            x="62"
            y="138"
            width="300"
            height="268"
            rx="14"
            fill="none"
            stroke="rgba(13,13,13,0.1)"
          />

          {/* Selection frame */}
          <g className="svc-rise" style={vars({ "--d": "0.16s" })}>
            <rect
              x="74"
              y="178"
              width="276"
              height="112"
              fill="rgba(255,77,0,0.035)"
              stroke="#ff4d00"
              strokeWidth="1.4"
            />
            {[
              [74, 178],
              [212, 178],
              [350, 178],
              [74, 234],
              [350, 234],
              [74, 290],
              [212, 290],
              [350, 290],
            ].map(([x, y]) => (
              <rect
                key={`${x}-${y}`}
                x={x - 3.5}
                y={y - 3.5}
                width="7"
                height="7"
                rx="1.5"
                fill="#f5f3ee"
                stroke="#ff4d00"
                strokeWidth="1.4"
              />
            ))}
            <rect x="74" y="290" width="108" height="18" rx="4" fill="#ff4d00" />
            <text
              x="128"
              y="303"
              textAnchor="middle"
              className="font-sans"
              fontSize="9.5"
              fontWeight="600"
              fill="#f5f3ee"
            >
              Hero · Auto Layout
            </text>
          </g>
        </g>

        {/* Live collaborator cursor */}
        <g className="svc-rise" style={vars({ "--d": "0.36s" })}>
          <g className="svc-cursor" style={{ offsetPath: `path("${CURSOR_PATH}")` }}>
            <path
              d="M 0 0 L 0 17 L 4.6 12.8 L 8 20 L 11.2 18.5 L 7.8 11.6 L 13.5 11 Z"
              fill="#f5f3ee"
              stroke="#12110f"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <g transform="translate(14 16)">
              <rect x="0" y="0" width="42" height="18" rx="9" fill="#ff4d00" />
              <text
                x="21"
                y="12.6"
                textAnchor="middle"
                className="font-sans"
                fontSize="9.5"
                fontWeight="600"
                fill="#f5f3ee"
              >
                Luis
              </text>
            </g>
          </g>
        </g>
      </g>

      {/* Tokens inspector */}
      <g className="svc-depth" style={depth(12)}>
        <g className="svc-rise" style={vars({ "--d": "0.1s" })} filter="url(#ux-shadow)">
          <rect
            x="540"
            y="80"
            width="222"
            height="246"
            rx="20"
            fill="#101117"
            stroke="rgba(245,243,238,0.15)"
          />
          <text
            x="558"
            y="107"
            className="font-sans"
            fontSize="13.5"
            fontWeight="600"
            fill="rgba(245,243,238,0.92)"
          >
            Design tokens
          </text>
          <text
            x="744"
            y="106"
            textAnchor="end"
            className="font-mono"
            fontSize="9.5"
            fill="rgba(245,243,238,0.4)"
          >
            v2.4
          </text>

          <text
            x="558"
            y="139"
            className="font-sans"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.48)"
          >
            COLOR
          </text>
          <g className="svc-orbit" style={vars({ "--o": "568px 161px", "--dur": "12s" })}>
            <circle
              cx="568"
              cy="161"
              r="14.5"
              fill="none"
              stroke="rgba(255,106,42,0.6)"
              strokeWidth="1.1"
              strokeDasharray="3 4"
            />
          </g>
          <circle cx="568" cy="161" r="10" fill="#ff4d00" />
          <circle cx="594" cy="161" r="10" fill="#f5f3ee" />
          <circle cx="620" cy="161" r="10" fill="#0d0d0d" stroke="rgba(245,243,238,0.25)" />
          <text x="640" y="165" className="font-mono" fontSize="10" fill="rgba(245,243,238,0.58)">
            #FF4D00
          </text>

          <line x1="558" y1="180" x2="744" y2="180" stroke="rgba(245,243,238,0.08)" />
          <text
            x="558"
            y="199"
            className="font-sans"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.48)"
          >
            {en ? "TYPE" : "TIPOGRAFÍA"}
          </text>
          <text x="558" y="238" className="font-serif" fontSize="42" fill="#f5f3ee">
            Aa
          </text>
          <text x="630" y="220" className="font-sans" fontSize="11.5" fill="rgba(245,243,238,0.78)">
            Instrument Serif
          </text>
          <text x="630" y="236" className="font-mono" fontSize="10" fill="rgba(245,243,238,0.48)">
            48 / 52 · -2%
          </text>

          <line x1="558" y1="250" x2="744" y2="250" stroke="rgba(245,243,238,0.08)" />
          <text
            x="558"
            y="268"
            className="font-sans"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.16em"
            fill="rgba(245,243,238,0.48)"
          >
            {en ? "SPACING" : "ESPACIADO"}
          </text>
          <rect
            x="558"
            y="280"
            width="10"
            height="14"
            rx="3"
            fill="rgba(255,77,0,0.2)"
            stroke="#ff7a33"
            strokeOpacity="0.8"
          />
          <rect
            x="574"
            y="280"
            width="18"
            height="14"
            rx="3"
            fill="rgba(255,77,0,0.12)"
            stroke="#ff7a33"
            strokeOpacity="0.6"
          />
          <rect
            x="598"
            y="280"
            width="28"
            height="14"
            rx="3"
            fill="rgba(255,77,0,0.06)"
            stroke="#ff7a33"
            strokeOpacity="0.4"
          />
          <text x="638" y="292" className="font-mono" fontSize="10" fill="rgba(245,243,238,0.52)">
            8 · 16 · 24
          </text>
        </g>
      </g>

      {/* Shipped site preview floating over the canvas */}
      <g className="svc-depth" style={depth(30)}>
        <g className="svc-float" style={vars({ "--dur": "8.2s", "--delay": "-2s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.2s" })} filter="url(#ux-shadow)">
            <g transform="rotate(-1.5 426 360)">
              <rect
                x="316"
                y="284"
                width="220"
                height="152"
                rx="16"
                fill="#12131a"
                stroke="rgba(245,243,238,0.18)"
              />
              <circle cx="332" cy="295" r="2.5" fill="#ff4d00" />
              <circle cx="342" cy="295" r="2.5" fill="rgba(245,243,238,0.22)" />
              <circle cx="352" cy="295" r="2.5" fill="rgba(245,243,238,0.22)" />
              <text
                x="364"
                y="299"
                className="font-sans"
                fontSize="10.5"
                fill="rgba(245,243,238,0.64)"
              >
                Art of Flavors
              </text>
              <text
                x="506"
                y="298"
                textAnchor="end"
                className="font-mono"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="0.12em"
                fill="rgba(245,243,238,0.5)"
              >
                LIVE
              </text>
              <circle cx="520" cy="295" r="3" fill="#66e0b0" className="svc-blink" />
              <g clipPath="url(#ux-preview-clip)">
                <image
                  href="/uploads/art-of-flavors-mockup.webp"
                  x="324"
                  y="312"
                  width="204"
                  height="116"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <rect
                x="324"
                y="312"
                width="204"
                height="116"
                rx="10"
                fill="none"
                stroke="rgba(245,243,238,0.14)"
              />
            </g>
          </g>
        </g>
      </g>

      {/* Handoff chip */}
      <g className="svc-depth" style={depth(-16)}>
        <g className="svc-float" style={vars({ "--dur": "6.6s", "--delay": "-1.5s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.3s" })} filter="url(#ux-shadow)">
            <rect
              x="564"
              y="366"
              width="170"
              height="42"
              rx="21"
              fill="rgba(255,77,0,0.12)"
              stroke="rgba(255,106,42,0.5)"
            />
            <circle cx="584" cy="387" r="3.5" fill="#ff6a2a" className="svc-blink" />
            <text
              x="596"
              y="391.5"
              className="font-sans"
              fontSize="12.5"
              fontWeight="500"
              fill="rgba(245,243,238,0.88)"
            >
              {en ? "Dev handoff" : "Handoff listo"}
            </text>
            <path
              d="M 700 387 H 714 M 709 382 L 714 387 L 709 392"
              fill="none"
              stroke="#ff9a5e"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
