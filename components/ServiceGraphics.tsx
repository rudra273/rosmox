"use client";

import { useId, type CSSProperties, type ReactElement } from "react";
import { m } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";
import type { ServiceSlug } from "@/lib/services";

/* ──────────────────────────────────────────────────────────
   Service illustrations — four architectural dark-mode SVGs
   crafted in a unified obsidian-glass + Codex Sky system:

     AI      · Layered Attention Prism (smoked-glass stack)
     Product · Modular Design System (12-col snapping layout)
     Testing · Optical Verification Scanner (live laser sweep)
     SEO     · Precision Ranking Ascent (glass pillars + curve)

   All share viewBox="0 0 420 220", unique `useId()` <defs>,
   and smooth CSS idle loops (`sg-*` in globals.css) that run
   while the card is open and pause under reduced motion.
   ────────────────────────────────────────────────────────── */

type ArtProps = {
  uid: string;
  live: boolean;
};

function cssVars(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}

/* ── 01 · Artificial Intelligence · Layered Attention Prism ── */

function AIArt({ uid, live }: ArtProps) {
  const plate = (cy: number) =>
    `M210 ${cy - 40} L316 ${cy} L210 ${cy + 40} L104 ${cy} Z`;
  const sideLeft = (cy: number) =>
    `M104 ${cy} L210 ${cy + 40} L210 ${cy + 46} L104 ${cy + 6} Z`;
  const sideRight = (cy: number) =>
    `M316 ${cy} L210 ${cy + 40} L210 ${cy + 46} L316 ${cy + 6} Z`;

  const layers = [
    { cy: 150, accent: false, delay: "0ms" },
    { cy: 112, accent: false, delay: "650ms" },
    { cy: 74, accent: true, delay: "1300ms" },
  ];

  const midPts: [number, number][] = [];
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      midPts.push([210 + (gx - gy) * 26, 112 + (gx + gy) * 10]);
    }
  }

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-amb`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.28" />
          <stop offset="52%" stopColor="#1d5cff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-plate`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2433" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0e1118" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`${uid}-plate-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#273a66" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#16213c" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0e121c" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c9aff" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#52acff" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${uid}-vbeam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1d5cff" stopOpacity="0" />
          <stop offset="50%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="112" rx="140" ry="76" fill={`url(#${uid}-amb)`} />

      {[150, 112, 74].map((cy, idx) => (
        <g key={cy} opacity={idx === 2 ? 0.72 : 0.32}>
          <line x1="68" y1={cy} x2="90" y2={cy} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <rect x="54" y={cy - 2} width="8" height="4" rx="1" fill={idx === 2 ? "#52acff" : "rgba(255,255,255,0.35)"} />
          <line x1="330" y1={cy} x2="352" y2={cy} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
          <circle cx="358" cy={cy} r="2" fill={idx === 2 ? "#7c9aff" : "rgba(255,255,255,0.28)"} />
        </g>
      ))}

      <line x1="210" y1="34" x2="210" y2="110" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />
      <line x1="104" y1="74" x2="104" y2="156" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />
      <line x1="316" y1="74" x2="316" y2="156" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 4" />

      {layers.map((layer, idx) => (
        <g key={layer.cy}>
          <path d={sideLeft(layer.cy)} fill="#0c0e14" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8" />
          <path d={sideRight(layer.cy)} fill="#111520" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
          <path
            d={plate(layer.cy)}
            fill={layer.accent ? `url(#${uid}-plate-top)` : `url(#${uid}-plate)`}
            stroke={layer.accent ? "rgba(82,172,255,0.62)" : "rgba(255,255,255,0.18)"}
            strokeWidth={layer.accent ? "1.25" : "1"}
          />
          <path
            d={plate(layer.cy)}
            fill="rgba(82,172,255,0.14)"
            stroke={`url(#${uid}-edge)`}
            strokeWidth="1.2"
            className={live ? "sg-step-light" : undefined}
            style={cssVars({ "--dur": "3.8s", "--d": layer.delay })}
          />

          {idx === 0 && (
            <path
              d="M156 150 L210 130 L264 150 L210 170 Z"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="3 4"
            />
          )}

          {idx === 1 &&
            midPts.map(([px, py], k) => (
              <circle
                key={k}
                cx={px}
                cy={py}
                r={k === 4 ? 3 : 1.9}
                fill={k === 4 ? "#52acff" : "rgba(185,195,255,0.55)"}
              />
            ))}

          {idx === 2 && (
            <>
              <path
                d="M168 74 L210 58 L252 74 L210 90 Z"
                fill="rgba(82,172,255,0.1)"
                stroke="rgba(185,195,255,0.5)"
                strokeWidth="0.9"
              />
              <circle cx="210" cy="74" r="4" fill="#ffffff" />
            </>
          )}
        </g>
      ))}

      {[178, 210, 242].map((x, idx) => (
        <g key={x}>
          <line
            x1={x}
            y1={idx === 1 ? 150 : 142}
            x2={x}
            y2={idx === 1 ? 34 : 74}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <line
            x1={x}
            y1={idx === 1 ? 150 : 142}
            x2={x}
            y2={idx === 1 ? 34 : 74}
            stroke={`url(#${uid}-vbeam)`}
            strokeWidth={idx === 1 ? "2" : "1.4"}
            strokeLinecap="round"
            strokeDasharray="22 100"
            className={live ? "sg-flow" : undefined}
            style={cssVars({
              "--dur": "3.4s",
              "--d": `${idx * 350}ms`,
              "--dash-start": "100",
              "--dash-end": "-40",
            })}
          />
        </g>
      ))}

      <g
        className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
        style={cssVars({ "--dur": "3.4s" })}
      >
        <ellipse
          cx="210"
          cy="34"
          rx="18"
          ry="7"
          fill="rgba(82,172,255,0.12)"
          stroke="rgba(185,195,255,0.75)"
          strokeWidth="1.1"
        />
        <circle cx="210" cy="34" r="2.6" fill="#ffffff" />
      </g>
    </>
  );
}

/* ── 02 · Product & Platform · Modular Design System ──────── */

function ProductArt({ uid, live }: ArtProps) {
  const cols = [56, 84, 112, 140, 168, 196, 224, 252, 280, 308, 336, 364];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1d5cff" stopOpacity="0.24" />
          <stop offset="60%" stopColor="#0d2b6b" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d222e" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`${uid}-hero`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e315c" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#101420" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <ellipse cx="210" cy="110" rx="158" ry="82" fill={`url(#${uid}-glow)`} />

      {cols.map((x) => (
        <line
          key={x}
          x1={x}
          y1="22"
          x2={x}
          y2="198"
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="1"
        />
      ))}
      {[34, 70, 142, 186].map((y) => (
        <line
          key={y}
          x1="46"
          y1={y}
          x2="374"
          y2={y}
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="1"
        />
      ))}

      {[
        [46, 22],
        [374, 22],
        [46, 198],
        [374, 198],
      ].map(([cx, cy], idx) => (
        <g key={idx} stroke="rgba(255,255,255,0.24)" strokeWidth="1">
          <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} />
          <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} />
        </g>
      ))}

      <g
        className={live ? "sg-guide-flash" : undefined}
        style={cssVars({ "--dur": "5.2s" })}
      >
        <line x1="146" y1="30" x2="146" y2="192" stroke="#52acff" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="278" y1="30" x2="278" y2="192" stroke="#52acff" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="56" y1="142" x2="364" y2="142" stroke="#7c9aff" strokeWidth="1" strokeDasharray="3 3" />
      </g>

      {/* Top Navigation Bar */}
      <g>
        <rect
          x="64"
          y="34"
          width="292"
          height="26"
          rx="6"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <rect x="74" y="43" width="16" height="8" rx="2.5" fill="#52acff" />
        <rect x="164" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.34)" />
        <rect x="198" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
        <rect x="232" y="45" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
        <rect x="316" y="42" width="30" height="10" rx="5" fill="rgba(255,255,255,0.14)" />
      </g>

      {/* Left Sidebar Rail */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--dx": "-14px", "--dy": "0px" })}
      >
        <rect
          x="64"
          y="70"
          width="74"
          height="116"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <rect x="74" y="82" width="54" height="12" rx="3.5" fill="rgba(82,172,255,0.18)" stroke="rgba(82,172,255,0.45)" strokeWidth="0.8" />
        {[104, 118, 132, 146, 160].map((y, idx) => (
          <rect
            key={y}
            x="76"
            y={y}
            width={idx === 2 ? 46 : 36}
            height="3.5"
            rx="1.75"
            fill="rgba(255,255,255,0.22)"
          />
        ))}
      </g>

      {/* Primary Focus Card */}
      <g>
        <rect
          x="148"
          y="70"
          width="124"
          height="64"
          rx="7"
          fill={`url(#${uid}-hero)`}
          stroke="rgba(82,172,255,0.52)"
          strokeWidth="1.15"
        />
        <line x1="158" y1="70.6" x2="262" y2="70.6" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
        <rect x="160" y="84" width="44" height="4" rx="2" fill="#7c9aff" />
        <rect x="160" y="95" width="92" height="6" rx="2" fill="#ffffff" />
        <rect x="160" y="107" width="68" height="3.5" rx="1.75" fill="rgba(255,255,255,0.34)" />
        <rect x="160" y="116" width="38" height="9" rx="4.5" fill="#2997ff" />
      </g>

      {/* Bottom Telemetry Strip */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--d": "180ms", "--dx": "0px", "--dy": "12px" })}
      >
        <rect
          x="148"
          y="144"
          width="124"
          height="42"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        {[160, 198, 236].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="154" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
            <rect
              x={x}
              y="163"
              width={idx === 1 ? 26 : 20}
              height="12"
              rx="2.5"
              fill={idx === 1 ? "rgba(82,172,255,0.28)" : "rgba(255,255,255,0.08)"}
            />
          </g>
        ))}
      </g>

      {/* Right Inspector Panel */}
      <g
        className={live ? "sg-snap-x" : undefined}
        style={cssVars({ "--dur": "5.2s", "--d": "120ms", "--dx": "14px", "--dy": "0px" })}
      >
        <rect
          x="282"
          y="70"
          width="74"
          height="116"
          rx="7"
          fill={`url(#${uid}-card)`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <rect x="292" y="82" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.52)" />
        <rect x="292" y="94" width="16" height="16" rx="4" fill="#2997ff" />
        <rect x="312" y="94" width="16" height="16" rx="4" fill="#7c9aff" />
        <rect x="332" y="94" width="14" height="16" rx="4" fill="rgba(255,255,255,0.16)" />

        <line x1="292" y1="128" x2="346" y2="128" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="292" y1="128" x2="326" y2="128" stroke="#52acff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="326" cy="128" r="3.5" fill="#ffffff" />

        <line x1="292" y1="148" x2="346" y2="148" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="292" y1="148" x2="314" y2="148" stroke="#7c9aff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="314" cy="148" r="3.5" fill="#ffffff" />

        <rect x="292" y="164" width="54" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
      </g>
    </>
  );
}

/* ── 03 · Software Testing & QA · Optical Verification Scanner ── */

function TestingArt({ uid, live }: ArtProps) {
  const rows = [
    { y: 70, barW: 132, spark: [12, 18, 14, 22], delay: "250ms" },
    { y: 100, barW: 158, spark: [18, 14, 24, 16], delay: "550ms" },
    { y: 130, barW: 118, spark: [10, 16, 20, 18], delay: "850ms" },
    { y: 160, barW: 146, spark: [16, 22, 18, 24], delay: "1150ms" },
  ];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#191d27" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#0d0f15" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id={`${uid}-laser`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2997ff" stopOpacity="0" />
          <stop offset="78%" stopColor="#52acff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <rect x="42" y="54" width="336" height="136" rx="0" />
        </clipPath>
      </defs>

      <ellipse cx="210" cy="112" rx="168" ry="86" fill={`url(#${uid}-glow)`} />

      <rect
        x="42"
        y="26"
        width="336"
        height="168"
        rx="12"
        fill={`url(#${uid}-panel)`}
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.1"
      />
      <line x1="56" y1="26.6" x2="364" y2="26.6" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />

      <line x1="42" y1="54" x2="378" y2="54" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="58" y="37" width="66" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
      <rect x="132" y="38" width="34" height="3.5" rx="1.75" fill="rgba(255,255,255,0.2)" />
      <rect
        x="306"
        y="33"
        width="56"
        height="14"
        rx="7"
        fill="rgba(41,151,255,0.14)"
        stroke="rgba(82,172,255,0.52)"
        strokeWidth="0.9"
      />
      <path
        d="M316 40 L318.8 42.6 L324 37.6"
        stroke="#52acff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="329" y="38.5" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.72)" />

      {rows.map((row, idx) => (
        <g key={row.y}>
          {idx > 0 && (
            <line x1="58" y1={row.y - 6} x2="362" y2={row.y - 6} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          )}

          <rect
            x="58"
            y={row.y}
            width="18"
            height="18"
            rx="4.5"
            fill="rgba(41,151,255,0.12)"
            stroke="rgba(82,172,255,0.48)"
            strokeWidth="1"
          />
          <path
            d={`M63 ${row.y + 9.2} L66 ${row.y + 12.2} L71.5 ${row.y + 6.4}`}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={live ? "sg-check-pop" : undefined}
            style={cssVars({ "--dur": "4.8s", "--d": row.delay })}
          />

          <rect x="88" y={row.y + 4} width="192" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
          <rect
            x="88"
            y={row.y + 4}
            width={row.barW}
            height="4"
            rx="2"
            fill={idx === 1 ? "#52acff" : "rgba(185,195,255,0.58)"}
            className={live ? "sg-origin-left sg-bar-reveal" : "sg-origin-left"}
            style={cssVars({ "--dur": "4.8s", "--d": row.delay })}
          />
          <rect x="88" y={row.y + 12} width={Math.round(row.barW * 0.56)} height="2.5" rx="1.25" fill="rgba(255,255,255,0.18)" />

          {row.spark.map((h, k) => (
            <rect
              key={k}
              x={312 + k * 12}
              y={row.y + 18 - Math.round(h * 0.6)}
              width="6"
              height={Math.round(h * 0.6)}
              rx="1.5"
              fill={k === 3 ? "rgba(82,172,255,0.65)" : "rgba(255,255,255,0.18)"}
            />
          ))}
        </g>
      ))}

      {live && (
        <g clipPath={`url(#${uid}-clip)`}>
          <g className="sg-scan-x" style={cssVars({ "--dur": "4.8s" })}>
            <rect x="34" y="54" width="46" height="136" fill={`url(#${uid}-laser)`} />
            <line x1="80" y1="54" x2="80" y2="190" stroke="#7c9aff" strokeWidth="1.4" opacity="0.9" />
          </g>
        </g>
      )}
    </>
  );
}

/* ── 04 · SEO & AI Search · Precision Ranking Ascent ──────── */

function SeoArt({ uid, live }: ArtProps) {
  const pillars = [
    { x: 64, h: 38 },
    { x: 122, h: 58 },
    { x: 180, h: 82 },
    { x: 238, h: 108 },
    { x: 296, h: 140, top: true },
  ];
  const base = 188;

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#1d5cff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-col`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232836" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#101218" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${uid}-col-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52acff" stopOpacity="0.46" />
          <stop offset="48%" stopColor="#1d5cff" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0d2b6b" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={`${uid}-curve`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c9aff" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#52acff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
      </defs>

      <ellipse cx="304" cy="92" rx="108" ry="82" fill={`url(#${uid}-glow)`} />

      {[56, 100, 144].map((y) => (
        <line key={y} x1="46" y1={y} x2="374" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
      ))}
      <line x1="46" y1={base} x2="374" y2={base} stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

      <g>
        <rect
          x="56"
          y="30"
          width="136"
          height="26"
          rx="13"
          fill="#141822"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <circle cx="72" cy="42.5" r="4.2" stroke="#7c9aff" strokeWidth="1.25" />
        <line x1="75" y1="45.6" x2="78" y2="48.5" stroke="#7c9aff" strokeWidth="1.25" strokeLinecap="round" />
        <rect x="86" y="41" width="58" height="3.5" rx="1.75" fill="rgba(255,255,255,0.52)" />
        <rect x="150" y="41" width="26" height="3.5" rx="1.75" fill="rgba(255,255,255,0.18)" />
      </g>

      {pillars.map((col) => {
        const y = base - col.h;
        return (
          <g
            key={col.x}
            className={col.top && live ? "sg-float-slow" : undefined}
            style={col.top ? cssVars({ "--dur": "4.6s" }) : undefined}
          >
            <rect
              x={col.x}
              y={y}
              width="42"
              height={col.h}
              rx="6"
              fill={col.top ? `url(#${uid}-col-top)` : `url(#${uid}-col)`}
              stroke={col.top ? "rgba(82,172,255,0.68)" : "rgba(255,255,255,0.14)"}
              strokeWidth={col.top ? "1.2" : "1"}
            />
            <line
              x1={col.x + 6}
              y1={y + 0.8}
              x2={col.x + 36}
              y2={y + 0.8}
              stroke={col.top ? "#ffffff" : "rgba(255,255,255,0.34)"}
              strokeWidth={col.top ? "1.6" : "1"}
              strokeLinecap="round"
            />
            {col.top && (
              <>
                <text
                  x={col.x + 21}
                  y={y + 22}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                  fontWeight="600"
                >
                  01
                </text>
                <circle
                  cx={col.x + 21}
                  cy={y - 16}
                  r="7"
                  fill="rgba(82,172,255,0.18)"
                  stroke="rgba(185,195,255,0.7)"
                  strokeWidth="1"
                  className={live ? "sg-origin sg-pulse-soft" : "sg-origin"}
                  style={cssVars({ "--dur": "3.2s" })}
                />
                <circle cx={col.x + 21} cy={y - 16} r="2.5" fill="#ffffff" />
              </>
            )}
          </g>
        );
      })}

      <path
        d="M85 138 C142 128 214 96 317 34"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
        strokeDasharray="3 5"
        fill="none"
      />
      <path
        d="M85 138 C142 128 214 96 317 34"
        stroke={`url(#${uid}-curve)`}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="48 240"
        className={live ? "sg-flow" : undefined}
        style={cssVars({
          "--dur": "3.8s",
          "--dash-start": "240",
          "--dash-end": "-64",
        })}
      />
    </>
  );
}

const ART: Record<ServiceSlug, (p: ArtProps) => ReactElement> = {
  "artificial-intelligence": AIArt,
  "product-platform-development": ProductArt,
  "software-testing-qa": TestingArt,
  "seo-ai-search": SeoArt,
};

export default function ServiceGraphic({
  art,
  open,
  reduceMotion,
}: {
  art: ServiceSlug;
  open: boolean;
  reduceMotion: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const Art = ART[art];
  const visible = reduceMotion || open;

  return (
    <m.svg
      viewBox="0 0 420 220"
      className="h-full w-full"
      fill="none"
      initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.65, ease: EASE_OUT }}
      aria-hidden
    >
      <Art uid={uid} live={open && !reduceMotion} />
    </m.svg>
  );
}
