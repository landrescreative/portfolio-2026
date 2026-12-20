import { useEffect, useRef, useState, type CSSProperties } from "react";
import { imageSize } from "@/lib/image";

const POSTER = "/uploads/service-3d-motion-poster.webp";
const EQ_BARS = [14, 26, 10, 32, 20, 36, 16, 28, 22, 12, 30, 18, 34, 15, 24, 11, 28, 19];
const RAYS = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2 + 0.08;
  return {
    x1: 400 + Math.cos(angle) * 82,
    y1: 250 + Math.sin(angle) * 82,
    x2: 400 + Math.cos(angle) * 640,
    y2: 250 + Math.sin(angle) * 640,
  };
});
const SATELLITE_PATH = "M 606 386 m -30 0 a 30 30 0 1 0 60 0 a 30 30 0 1 0 -60 0";

const depth = (d: number, extra: Record<string, string | number> = {}) =>
  ({ "--depth": d, ...extra }) as CSSProperties;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Only play the loop when the visitor has not asked for reduced motion. */
function usePlayMotion() {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlay(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return play;
}

/**
 * Service 05 — 3D & motion graphics.
 * The real 3D/motion loop runs inside a framed viewport while the layers,
 * easing curve, render meter and orbit rig react around it. Decorative.
 */
export function MotionScene({ lang, playing = true }: { lang: "es" | "en"; playing?: boolean }) {
  const en = lang === "en";
  const play = usePlayMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const layers = en
    ? ["Camera", "Light", "Material", "Render"]
    : ["Cámara", "Luz", "Material", "Render"];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      const started = video.play();
      if (started) started.catch(() => undefined);
    } else {
      video.pause();
    }
  }, [playing, play]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b0b0d]">
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="presentation"
      >
        <defs>
          <radialGradient id="mo-glow-a" cx="50%" cy="48%" r="46%">
            <stop offset="0" stopColor="#ff4d00" stopOpacity="0.28" />
            <stop offset="0.55" stopColor="#ff4d00" stopOpacity="0.06" />
            <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mo-glow-b" cx="88%" cy="14%" r="46%">
            <stop offset="0" stopColor="#8fb4ff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#8fb4ff" stopOpacity="0" />
          </radialGradient>
          <filter id="mo-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="12"
              floodColor="#000000"
              floodOpacity="0.5"
            />
          </filter>
        </defs>

        <rect width="800" height="500" fill="#0b0b0d" />
        <g stroke="rgba(245,243,238,0.045)" strokeWidth="1">
          {RAYS.map((ray, i) => (
            <line key={i} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />
          ))}
        </g>
        <rect width="800" height="500" fill="url(#mo-glow-a)" />
        <rect width="800" height="500" fill="url(#mo-glow-b)" />

        {/* Orbit rig behind the viewport */}
        <g className="svc-depth" style={depth(-18)}>
          <g className="svc-orbit" style={vars({ "--o": "400px 250px", "--dur": "60s" })}>
            <circle
              cx="400"
              cy="250"
              r="216"
              fill="none"
              stroke="rgba(245,243,238,0.08)"
              strokeWidth="1.2"
              strokeDasharray="2 10"
            />
            <circle
              cx="400"
              cy="250"
              r="168"
              fill="none"
              stroke="rgba(255,77,0,0.17)"
              strokeWidth="1"
              strokeDasharray="40 24 5 24"
            />
          </g>
        </g>

        {/* Layers panel */}
        <g className="svc-depth" style={depth(16)}>
          <g className="svc-float" style={vars({ "--dur": "7.8s", "--delay": "-1.4s" })}>
            <g className="svc-rise" style={vars({ "--d": "0.1s" })} filter="url(#mo-shadow)">
              <rect
                x="34"
                y="128"
                width="196"
                height="196"
                rx="18"
                fill="rgba(15,16,22,0.96)"
                stroke="rgba(245,243,238,0.15)"
              />
              <text
                x="52"
                y="152"
                className="font-sans"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.2em"
                fill="rgba(245,243,238,0.46)"
              >
                {en ? "SCENE" : "ESCENA"}
              </text>
              <text
                x="212"
                y="152"
                textAnchor="end"
                className="font-mono"
                fontSize="9.5"
                fill="rgba(255,154,94,0.85)"
              >
                3D
              </text>
              {layers.map((label, i) => {
                const y = 166 + i * 30;
                const active = i === 0;
                return (
                  <g key={label}>
                    {active ? (
                      <rect
                        x="44"
                        y={y}
                        width="176"
                        height="26"
                        rx="8"
                        fill="rgba(255,77,0,0.12)"
                        stroke="rgba(255,106,42,0.34)"
                      />
                    ) : null}
                    {active ? (
                      <rect x="44" y={y + 6} width="2.5" height="14" rx="1.25" fill="#ff6a2a" />
                    ) : null}
                    <rect
                      x="56"
                      y={y + 8}
                      width="10"
                      height="10"
                      rx="3"
                      fill="none"
                      stroke={active ? "#ff8a4d" : "rgba(245,243,238,0.3)"}
                      strokeWidth="1.3"
                    />
                    <text
                      x="76"
                      y={y + 17.5}
                      className="font-sans"
                      fontSize="13"
                      fontWeight={active ? 500 : 400}
                      fill={active ? "rgba(245,243,238,0.94)" : "rgba(245,243,238,0.56)"}
                    >
                      {label}
                    </text>
                    <circle
                      cx="208"
                      cy={y + 13}
                      r="2.2"
                      fill={active ? "#ff7a33" : "rgba(245,243,238,0.22)"}
                    />
                    {active ? (
                      <circle cx="208" cy={y + 13} r="2.2" fill="#ff7a33" className="svc-blink" />
                    ) : null}
                  </g>
                );
              })}
              <text x="52" y="303" className="font-mono" fontSize="9" fill="rgba(245,243,238,0.36)">
                {en ? "4 layers · live" : "4 capas · en vivo"}
              </text>
            </g>
          </g>
        </g>

        {/* Easing curve card */}
        <g className="svc-depth" style={depth(16)}>
          <g className="svc-float" style={vars({ "--dur": "8.6s", "--delay": "-3.2s" })}>
            <g className="svc-rise" style={vars({ "--d": "0.22s" })} filter="url(#mo-shadow)">
              <rect
                x="34"
                y="344"
                width="196"
                height="92"
                rx="18"
                fill="rgba(15,16,22,0.96)"
                stroke="rgba(245,243,238,0.15)"
              />
              <text
                x="52"
                y="363"
                className="font-sans"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="0.2em"
                fill="rgba(245,243,238,0.46)"
              >
                EASING · MOTION
              </text>
              <line x1="56" y1="374" x2="212" y2="374" stroke="rgba(245,243,238,0.07)" />
              <line x1="56" y1="420" x2="212" y2="420" stroke="rgba(245,243,238,0.07)" />
              <line
                x1="56"
                y1="420"
                x2="118"
                y2="420"
                stroke="rgba(255,122,51,0.42)"
                strokeWidth="1"
              />
              <line
                x1="212"
                y1="374"
                x2="150"
                y2="374"
                stroke="rgba(255,122,51,0.32)"
                strokeWidth="1"
              />
              <path
                d="M 56 420 C 118 420, 150 374, 212 374"
                fill="none"
                stroke="rgba(245,243,238,0.18)"
                strokeWidth="2.4"
              />
              <path
                d="M 56 420 C 118 420, 150 374, 212 374"
                fill="none"
                stroke="#ff7a33"
                strokeWidth="1.8"
              />
              <circle cx="56" cy="420" r="3" fill="#ff7a33" />
              <circle cx="212" cy="374" r="3" fill="#ff7a33" />
              <circle cx="118" cy="420" r="3" fill="#0b0b0d" stroke="#ff7a33" strokeWidth="1.4" />
              <circle cx="150" cy="374" r="3" fill="#0b0b0d" stroke="#ff7a33" strokeWidth="1.4" />
              <circle
                cx="0"
                cy="0"
                r="4.5"
                fill="#ffb38f"
                className="svc-packet"
                style={
                  {
                    offsetPath: 'path("M 56 420 C 118 420, 150 374, 212 374")',
                    "--dur": "2.2s",
                    animationTimingFunction: "cubic-bezier(0.45, 0, 0.25, 1)",
                    filter: "drop-shadow(0 0 6px rgba(255,77,0,0.9))",
                  } as CSSProperties
                }
              />
            </g>
          </g>
        </g>

        {/* Render meter */}
        <g className="svc-depth" style={depth(-14)}>
          <g className="svc-float" style={vars({ "--dur": "7.2s", "--delay": "-2.4s" })}>
            <g className="svc-rise" style={vars({ "--d": "0.18s" })} filter="url(#mo-shadow)">
              <rect
                x="560"
                y="122"
                width="206"
                height="184"
                rx="18"
                fill="rgba(15,16,22,0.96)"
                stroke="rgba(245,243,238,0.15)"
              />
              <text
                x="578"
                y="148"
                className="font-sans"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.2em"
                fill="rgba(245,243,238,0.46)"
              >
                RENDER
              </text>
              <text
                x="734"
                y="148.5"
                textAnchor="end"
                className="font-mono"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="0.12em"
                fill="rgba(245,243,238,0.52)"
              >
                REC
              </text>
              <circle cx="746" cy="145" r="3" fill="#ff4d00" className="svc-blink" />
              <text
                x="578"
                y="188"
                className="font-sans"
                fontSize="30"
                fontWeight="600"
                fill="#f5f3ee"
              >
                24 fps
              </text>
              <text
                x="578"
                y="209"
                className="font-mono"
                fontSize="11"
                fill="rgba(245,243,238,0.58)"
              >
                Blender → WebGL
              </text>
              <rect x="578" y="226" width="170" height="4" rx="2" fill="rgba(245,243,238,0.1)" />
              <rect
                x="578"
                y="226"
                width="170"
                height="4"
                rx="2"
                fill="#ff6a2a"
                className="svc-render-fill"
                style={{ transformOrigin: "578px 228px" }}
              />
              {EQ_BARS.map((height, i) => {
                const x = 578 + i * 9.4;
                const fill =
                  i % 3 === 0 ? "#ff7a33" : i % 3 === 1 ? "#66e0b0" : "rgba(245,243,238,0.32)";
                return (
                  <rect
                    key={i}
                    x={x}
                    y={286 - height}
                    width="5"
                    height={height}
                    rx="2.5"
                    fill={fill}
                    className="svc-eq"
                    style={
                      {
                        transformOrigin: `${x}px 286px`,
                        "--dur": `${0.8 + (i % 4) * 0.14}s`,
                        "--delay": `${(i % 7) * 0.11}s`,
                      } as CSSProperties
                    }
                  />
                );
              })}
            </g>
          </g>
        </g>

        {/* 3D pipeline */}
        <g className="svc-depth" style={depth(-14)}>
          <g className="svc-float" style={vars({ "--dur": "7.6s", "--delay": "-3.6s" })}>
            <g className="svc-rise" style={vars({ "--d": "0.26s" })} filter="url(#mo-shadow)">
              <rect
                x="560"
                y="326"
                width="206"
                height="96"
                rx="18"
                fill="rgba(15,16,22,0.96)"
                stroke="rgba(245,243,238,0.15)"
              />
              <text
                x="578"
                y="348"
                className="font-sans"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.2em"
                fill="rgba(245,243,238,0.46)"
              >
                3D PIPELINE
              </text>
              <ellipse
                cx="606"
                cy="386"
                rx="30"
                ry="11"
                transform="rotate(-20 606 386)"
                fill="none"
                stroke="rgba(255,122,51,0.55)"
                strokeWidth="1.4"
              />
              <ellipse
                cx="606"
                cy="386"
                rx="22"
                ry="8"
                transform="rotate(38 606 386)"
                fill="none"
                stroke="rgba(143,180,255,0.42)"
                strokeWidth="1.2"
              />
              <circle
                cx="606"
                cy="386"
                r="30"
                fill="none"
                stroke="rgba(255,122,51,0.3)"
                strokeWidth="1.1"
                strokeDasharray="3 5"
              />
              <circle
                cx="606"
                cy="386"
                r="9"
                fill="rgba(255,77,0,0.22)"
                stroke="#ff8a4d"
                strokeWidth="1.4"
              />
              <circle cx="606" cy="386" r="3" fill="#ff8a4d" />
              <circle
                cx="0"
                cy="0"
                r="3.2"
                fill="#ff9a5e"
                className="svc-satellite"
                style={
                  {
                    offsetPath: `path("${SATELLITE_PATH}")`,
                    filter: "drop-shadow(0 0 5px rgba(255,122,51,0.9))",
                  } as CSSProperties
                }
              />
              <text
                x="654"
                y="384"
                className="font-sans"
                fontSize="13.5"
                fontWeight="500"
                fill="rgba(245,243,238,0.9)"
              >
                Blender
              </text>
              <text
                x="654"
                y="401"
                className="font-mono"
                fontSize="10.5"
                fill="rgba(245,243,238,0.55)"
              >
                Three.js · GLB
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Real motion loop in the viewport */}
      <div
        className="svc-depth-html absolute z-10 overflow-hidden bg-[#0e0f13]"
        style={
          {
            left: "32.5%",
            top: "14.8%",
            width: "35%",
            height: "72.8%",
            borderRadius: "8% / 6.2%",
            "--depth": -22,
            boxShadow:
              "0 30px 70px -18px rgba(0,0,0,0.85), 0 0 0 1px rgba(245,243,238,0.16), 0 0 64px -10px rgba(255,77,0,0.36)",
          } as CSSProperties
        }
      >
        {play ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
          >
            <source src="/uploads/service-3d-motion.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src={POSTER}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            {...imageSize(POSTER)}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(11,11,13,0.42) 0%, rgba(11,11,13,0) 22%, rgba(11,11,13,0) 72%, rgba(11,11,13,0.7) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-3.5 hidden items-center justify-between sm:flex"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-canvas/85">
            <span className="size-1.5 rounded-full bg-accent" />
            3D · Motion
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.12em] text-canvas/70">LOOP 8.5s</span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-3.5 hidden items-center gap-2 sm:flex"
        >
          <span className="font-mono text-[8.5px] tracking-[0.14em] text-canvas/60">00:00</span>
          <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-canvas/20">
            <span className="svc-render-fill absolute inset-0 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[8.5px] tracking-[0.14em] text-canvas/60">00:08</span>
        </div>
      </div>

      {/* Framing marks around the viewport */}
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        aria-hidden="true"
      >
        <g fill="none" stroke="#ff6a2a" strokeWidth="2" strokeLinecap="round" opacity="0.9">
          <path d="M 246 78 V 60 H 264" />
          <path d="M 536 60 H 554 V 78" />
          <path d="M 246 434 V 452 H 264" />
          <path d="M 536 452 H 554 V 434" />
        </g>
      </svg>
    </div>
  );
}
