import type { CSSProperties } from "react";

const FLOW = "M 430 92 C 500 34, 630 76, 680 226";

const depth = (d: number, extra: Record<string, string | number> = {}) =>
  ({ "--depth": d, ...extra }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * Service 01 — Web development.
 * A real Next Era browser shot surrounded by the live pipeline: wireframe
 * layer, deploy log, mobile build and a signal travelling from desktop to
 * phone. Decorative (the stage is aria-hidden).
 */
export function WebScene() {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id="web-glow-a" cx="76%" cy="16%" r="64%">
          <stop offset="0" stopColor="#ff4d00" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#ff4d00" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="web-glow-b" cx="8%" cy="92%" r="58%">
          <stop offset="0" stopColor="#8fb4ff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#8fb4ff" stopOpacity="0" />
        </radialGradient>
        <pattern id="web-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 H 0 V 40"
            fill="none"
            stroke="#f5f3ee"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id="web-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="web-screen">
          <rect x="214" y="142" width="416" height="248" rx="12" />
        </clipPath>
        <clipPath id="web-phone-screen">
          <rect x="628" y="234" width="92" height="202" rx="16" />
        </clipPath>
        <filter id="web-shadow" x="-25%" y="-25%" width="150%" height="165%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>

      <rect width="800" height="500" fill="#0b0b0d" />
      <rect width="800" height="500" fill="url(#web-grid)" />
      <rect width="800" height="500" fill="url(#web-glow-a)" />
      <rect width="800" height="500" fill="url(#web-glow-b)" />

      {/* Slow orbit rings behind the browser */}
      <g className="svc-depth" style={depth(-18)}>
        <g className="svc-orbit" style={vars({ "--o": "420px 252px", "--dur": "48s" })}>
          <circle
            cx="420"
            cy="252"
            r="228"
            fill="none"
            stroke="rgba(245,243,238,0.08)"
            strokeWidth="1.2"
            strokeDasharray="2 10"
          />
          <circle
            cx="420"
            cy="252"
            r="174"
            fill="none"
            stroke="rgba(255,77,0,0.17)"
            strokeWidth="1"
            strokeDasharray="46 28 6 28"
          />
        </g>
      </g>

      {/* Main browser window with the real Next Era cover */}
      <g className="svc-depth" style={depth(-6)}>
        <g className="svc-rise" style={vars({ "--d": "0.05s" })} filter="url(#web-shadow)">
          <rect
            x="202"
            y="92"
            width="440"
            height="312"
            rx="20"
            fill="#101117"
            stroke="rgba(245,243,238,0.15)"
          />
          <path
            d="M 202 112 a 20 20 0 0 1 20 -20 h 400 a 20 20 0 0 1 20 20 v 20 h -440 z"
            fill="#171820"
          />
          <line x1="202" y1="132" x2="642" y2="132" stroke="rgba(245,243,238,0.08)" />
          <circle cx="224" cy="112" r="4.5" fill="#ff4d00" />
          <circle cx="240" cy="112" r="4.5" fill="rgba(245,243,238,0.22)" />
          <circle cx="256" cy="112" r="4.5" fill="rgba(245,243,238,0.22)" />
          <rect x="282" y="100" width="168" height="24" rx="12" fill="rgba(245,243,238,0.06)" />
          <circle cx="296" cy="112" r="3" fill="#66e0b0" />
          <text x="306" y="116" className="font-mono" fontSize="11" fill="rgba(245,243,238,0.62)">
            next-era · preview
          </text>

          <g clipPath="url(#web-screen)">
            <image
              href="/uploads/next-era-cover.webp"
              x="214"
              y="142"
              width="416"
              height="248"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="214" y="142" width="416" height="248" fill="url(#web-sheen)" />
          </g>

          <rect
            x="527"
            y="154"
            width="90"
            height="27"
            rx="13.5"
            fill="rgba(11,11,13,0.72)"
            stroke="rgba(245,243,238,0.22)"
          />
          <circle cx="542" cy="167.5" r="3.5" fill="#66e0b0" className="svc-blink" />
          <text
            x="552"
            y="171.5"
            className="font-mono"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="0.12em"
            fill="rgba(245,243,238,0.88)"
          >
            LIVE
          </text>
        </g>
      </g>

      {/* Signal travelling from the desktop build to the phone */}
      <g>
        <path
          d={FLOW}
          fill="none"
          stroke="rgba(245,243,238,0.16)"
          strokeWidth="1.4"
          strokeDasharray="3 8"
          className="svc-dash"
        />
        {[0, 1.3, 2.6].map((delay) => (
          <circle
            key={delay}
            cx="0"
            cy="0"
            r="4"
            fill="#ff8a4d"
            className="svc-packet"
            style={
              {
                offsetPath: `path("${FLOW}")`,
                "--dur": "3.9s",
                "--delay": `${delay}s`,
                filter: "drop-shadow(0 0 6px rgba(255,77,0,0.9))",
              } as CSSProperties
            }
          />
        ))}
      </g>

      {/* Floating wireframe layer */}
      <g className="svc-depth" style={depth(30)}>
        <g className="svc-float" style={vars({ "--dur": "7.5s", "--delay": "-1.2s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.16s" })} filter="url(#web-shadow)">
            <g transform="rotate(-4 130 283)">
              <rect
                x="46"
                y="176"
                width="168"
                height="214"
                rx="16"
                fill="#111219"
                stroke="rgba(245,243,238,0.18)"
              />
              <circle cx="64" cy="196" r="4" fill="#ff4d00" />
              <rect x="74" y="192" width="34" height="7" rx="3.5" fill="rgba(245,243,238,0.36)" />
              <rect x="182" y="192" width="18" height="7" rx="3.5" fill="rgba(245,243,238,0.14)" />
              <rect
                x="60"
                y="214"
                width="140"
                height="58"
                rx="10"
                fill="rgba(245,243,238,0.04)"
                stroke="rgba(245,243,238,0.26)"
                strokeDasharray="4 5"
              />
              <circle cx="78" cy="232" r="7" fill="none" stroke="rgba(245,243,238,0.36)" />
              <rect x="92" y="228" width="64" height="6" rx="3" fill="rgba(245,243,238,0.3)" />
              <rect x="72" y="252" width="66" height="5" rx="2.5" fill="rgba(245,243,238,0.18)" />
              {[
                [60, 214],
                [200, 214],
                [60, 272],
                [200, 272],
              ].map(([x, y]) => (
                <rect
                  key={`${x}-${y}`}
                  x={x - 3.5}
                  y={y - 3.5}
                  width="7"
                  height="7"
                  rx="1.5"
                  fill="#111219"
                  stroke="#ff6a2a"
                  strokeWidth="1.4"
                />
              ))}
              <rect
                x="60"
                y="286"
                width="66"
                height="40"
                rx="8"
                fill="none"
                stroke="rgba(245,243,238,0.22)"
                strokeDasharray="4 5"
              />
              <rect
                x="134"
                y="286"
                width="66"
                height="40"
                rx="8"
                fill="none"
                stroke="rgba(245,243,238,0.22)"
                strokeDasharray="4 5"
              />
              <rect x="70" y="298" width="34" height="5" rx="2.5" fill="rgba(245,243,238,0.28)" />
              <rect x="70" y="308" width="24" height="5" rx="2.5" fill="rgba(245,243,238,0.14)" />
              <rect x="144" y="298" width="30" height="5" rx="2.5" fill="rgba(245,243,238,0.28)" />
              <rect x="144" y="308" width="40" height="5" rx="2.5" fill="rgba(245,243,238,0.14)" />
              <rect x="60" y="340" width="92" height="7" rx="3.5" fill="rgba(245,243,238,0.28)" />
              <rect x="60" y="353" width="58" height="6" rx="3" fill="rgba(245,243,238,0.15)" />
              <rect x="60" y="368" width="48" height="14" rx="7" fill="#ff4d00" />
            </g>
          </g>
        </g>
      </g>

      {/* Score chip */}
      <g className="svc-depth" style={depth(16)}>
        <g className="svc-float" style={vars({ "--dur": "6.2s", "--delay": "-2.4s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.28s" })} filter="url(#web-shadow)">
            <rect
              x="562"
              y="98"
              width="180"
              height="54"
              rx="27"
              fill="rgba(16,17,23,0.95)"
              stroke="rgba(245,243,238,0.18)"
            />
            <circle
              cx="590"
              cy="125"
              r="14"
              fill="rgba(255,77,0,0.16)"
              stroke="#ff7a33"
              strokeWidth="1.6"
            />
            <path
              d="M 583 125 l 5 5 l 9 -10"
              fill="none"
              stroke="#ffb38f"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="614"
              y="122"
              className="font-sans"
              fontSize="15"
              fontWeight="600"
              fill="#f5f3ee"
            >
              SEO 100
            </text>
            <text
              x="614"
              y="139"
              className="font-sans"
              fontSize="11.5"
              fill="rgba(245,243,238,0.6)"
            >
              Next.js · React
            </text>
          </g>
        </g>
      </g>

      {/* Phone build */}
      <g className="svc-depth" style={depth(22)}>
        <g className="svc-float" style={vars({ "--dur": "8s", "--delay": "-3s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.22s" })} filter="url(#web-shadow)">
            <g transform="rotate(3 674 336)">
              <rect
                x="620"
                y="226"
                width="108"
                height="218"
                rx="24"
                fill="#0f1015"
                stroke="rgba(245,243,238,0.24)"
                strokeWidth="1.5"
              />
              <g clipPath="url(#web-phone-screen)">
                <rect x="628" y="234" width="92" height="202" fill="#f5f3ee" />
                <image
                  href="/uploads/next-era-cover.webp"
                  x="628"
                  y="234"
                  width="92"
                  height="100"
                  preserveAspectRatio="xMidYMid slice"
                />
                <rect x="638" y="346" width="54" height="7" rx="3.5" fill="#16130f" />
                <rect x="638" y="360" width="70" height="4" rx="2" fill="rgba(13,13,13,0.32)" />
                <rect x="638" y="368" width="56" height="4" rx="2" fill="rgba(13,13,13,0.2)" />
                <rect x="638" y="384" width="48" height="16" rx="8" fill="#ff4d00" />
                <rect x="648" y="390.5" width="28" height="3" rx="1.5" fill="#f5f3ee" />
                <rect x="638" y="410" width="72" height="18" rx="9" fill="rgba(13,13,13,0.07)" />
                <circle cx="650" cy="419" r="2.5" fill="rgba(13,13,13,0.3)" />
                <circle cx="660" cy="419" r="2.5" fill="rgba(13,13,13,0.16)" />
                <circle cx="670" cy="419" r="2.5" fill="rgba(13,13,13,0.16)" />
              </g>
              <rect x="654" y="231" width="40" height="10" rx="5" fill="#0b0b0d" />
            </g>
          </g>
        </g>
      </g>

      {/* Build log */}
      <g className="svc-depth" style={depth(-26)}>
        <g className="svc-float" style={vars({ "--dur": "8.4s", "--delay": "-2.2s" })}>
          <g className="svc-rise" style={vars({ "--d": "0.34s" })} filter="url(#web-shadow)">
            <rect
              x="34"
              y="362"
              width="220"
              height="84"
              rx="16"
              fill="rgba(13,14,19,0.96)"
              stroke="rgba(245,243,238,0.16)"
            />
            <circle cx="52" cy="380" r="3" fill="#ff4d00" />
            <text
              x="62"
              y="383.5"
              className="font-mono"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.18em"
              fill="rgba(245,243,238,0.45)"
            >
              BUILD
            </text>
            <circle cx="236" cy="380" r="3" fill="#66e0b0" className="svc-blink" />
            <text x="50" y="402" className="font-mono" fontSize="11" fill="rgba(245,243,238,0.86)">
              <tspan fill="#ff8a4d">$</tspan> npm run build
            </text>
            <text x="50" y="418" className="font-mono" fontSize="11" fill="rgba(245,243,238,0.8)">
              <tspan fill="#66e0b0">✓</tspan> compiled · 0 errors
            </text>
            <text x="50" y="434" className="font-mono" fontSize="11" fill="rgba(245,243,238,0.86)">
              <tspan fill="#ff8a4d">→</tspan> live · Next.js
            </text>
            <rect
              x="170"
              y="425"
              width="5.5"
              height="10.5"
              rx="1"
              fill="#ff7a33"
              className="svc-caret"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
