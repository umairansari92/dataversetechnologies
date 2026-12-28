import { cn } from "@/lib/utils";
import styles from "./services.module.css";

// The square faces share a projection. The rims stay in screen space to keep
// the cut edges the same thickness on all three layers.
const projection = "matrix(.94 .46 -.94 .46 0 0)";
const frontEdge = "M-221 0 Q-221 7 -207 14 L-25 103 Q0 115 25 103 L207 14 Q221 7 221 0";
const face =
  frontEdge + " Q221 -7 207 -14 L25 -103 Q0 -115 -25 -103 L-207 -14 Q-221 -7 -221 0Z";
const edgeReflections = [
  "#d8faff",
  "#2c82f8",
  "#1641a2",
  "#537ae9",
  "#0c2767",
  "#215beb",
  "#9edfff",
  "#3479ff",
  "#bff9ff",
  "#2454df",
  "#123792",
  "#080f34",
  "#4076ed",
  "#12389f",
  "#1e57ec",
  "#a0f6ff",
];
const etchings = Array.from({ length: 8 }, (_, index) => index * 6);
function GlassDefinitions() {
  return (
    <defs>
      <linearGradient id="dv-rim">
        {edgeReflections.map((color, index) => (
          <stop
            stopColor={color}
            key={color}
            offset={index / (edgeReflections.length - 1)}
          />
        ))}
      </linearGradient>
      <linearGradient id="dv-glass" x1=".12" x2=".84" y1=".04" y2=".92">
        <stop stopColor="#d3f6ff" />
        <stop offset=".12" stopColor="#579bfc" />
        <stop offset=".33" stopColor="#143899" />
        <stop offset=".56" stopColor="#123fdc" />
        <stop offset=".78" stopColor="#2673f7" />
        <stop offset="1" stopColor="#8ff4ff" />
      </linearGradient>
      <linearGradient id="dv-reflection" x1=".15" x2=".95" y2=".4">
        <stop stopColor="#c7efff" stopOpacity=".8" />
        <stop offset=".33" stopColor="#61a7ff" stopOpacity=".05" />
        <stop offset=".5" stopColor="#111d5e" stopOpacity=".52" />
        <stop offset=".85" stopColor="#98eeff" stopOpacity=".05" />
        <stop offset="1" stopColor="white" stopOpacity=".73" />
      </linearGradient>
      <radialGradient id="dv-core">
        <stop stopColor="#b3fcff" />
        <stop offset=".4" stopColor="#1a8dff" />
        <stop offset=".77" stopColor="#1135a8" />
        <stop offset="1" stopColor="#081b52" />
      </radialGradient>
      <radialGradient id="dv-light">
        <stop stopColor="#2177ff" stopOpacity=".48" />
        <stop offset="1" stopColor="#1b5cd5" stopOpacity="0" />
      </radialGradient>
      <pattern id="dv-dots" width="8" height="8" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r=".9" fill="#bdf6ff" />
      </pattern>
      <pattern id="dv-lines" width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 0H6V6" stroke="#a9efff" strokeWidth=".65" fill="none" />
      </pattern>
      <pattern id="dv-grid" width="88" height="43" patternUnits="userSpaceOnUse">
        <path
          d="M0 0L88 43M88 0L0 43"
          stroke="#7faeff"
          strokeOpacity=".16"
          strokeWidth=".65"
        />
        <circle cx="44" cy="21.5" r="1.4" fill="#bbe9ff" opacity=".38" />
      </pattern>
      <radialGradient id="dv-fade">
        <stop offset=".44" stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="dv-grid-mask">
        <ellipse cx="360" cy="280" rx="413" ry="303" fill="url(#dv-fade)" />
      </mask>
      <g id="dv-side">
        <path
          d={
            frontEdge +
            "v20 q0 7 -14 14 l-182 89 q-25 12 -50 0 l-182 -89 q-14 -7 -14 -14Z"
          }
          fill="url(#dv-rim)"
        />
        {[1, 4, 7, 13, 16, 19, 20].map((distance) => (
          <path
            key={distance}
            transform={"translate(0 " + distance + ")"}
            d={frontEdge}
            fill="none"
            stroke={distance === 13 || distance === 4 ? "#071551" : "#beffff"}
            strokeWidth={distance === 19 ? 1.8 : 0.85}
            opacity={distance === 20 || distance === 1 ? 0.95 : 0.5}
          />
        ))}
      </g>
      <g
        id="dv-circuit"
        stroke="#93deff"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      >
        {etchings.map((offset) => (
          <g key={offset}>
            <path d={`M${offset} 32 V${55 + offset / 2} l18 18v${29 - offset / 2}`} />
            <circle cx={offset + 18} cy="103" r="1.7" fill="white" stroke="none" />
          </g>
        ))}
      </g>
      <g id="dv-chip">
        <use href="#dv-side" />
        <path d={face} fill="url(#dv-core)" stroke="#91d6fc" strokeWidth="1.7" />
        <g transform={projection}>
          <rect
            x="-100"
            y="-100"
            width="200"
            height="200"
            rx="14"
            fill="url(#dv-dots)"
            opacity=".55"
          />
          {[0, 90, 180, 270].map((angle) => (
            <g transform={"rotate(" + angle + ")"} key={angle}>
              <use href="#dv-circuit" />
              <use href="#dv-circuit" transform="scale(-1 1)" />
            </g>
          ))}
          <rect x="-38" y="-38" width="76" height="76" fill="#b9faff" rx="7" />
        </g>
        <path
          d={face}
          transform="scale(.94)"
          stroke="#c3fdff"
          strokeWidth="1"
          fill="none"
        />
      </g>
      <g id="dv-trace" stroke="#598fdd" fill="none" strokeWidth="1">
        <path
          id="dv-route"
          pathLength="170"
          d="M187 281 99 324v30l-46 22M192 237 62 173M487 166 622 100h42M540 304l85 41v32l51 25M497 382l60 30v39"
        />
        {[
          [99, 354],
          [62, 173],
          [622, 100],
          [625, 345],
          [557, 451],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="3.4"
            fill="#9eefff"
            stroke="#1f66d5"
            strokeWidth="2"
          />
        ))}
      </g>
    </defs>
  );
}

export function ServiceStack() {
  return (
    <svg
      className={styles.stack}
      viewBox="0 0 720 540"
      aria-hidden="true"
      focusable="false"
    >
      <GlassDefinitions />
      <g mask="url(#dv-grid-mask)">
        <rect width="720" height="540" fill="url(#dv-grid)" />
        <use href="#dv-trace" />
        <use
          href="#dv-route"
          className={styles.signal}
          stroke="#7dd3fc"
          strokeWidth="2"
          fill="none"
        />
      </g>
      <ellipse cx="360" cy="284" rx="340" ry="276" fill="url(#dv-light)" />
      <g transform="translate(360 352)">
        <g className={cn(styles.layer, styles.automation)}>
          <ellipse cy="67" rx="265" ry="102" fill="url(#dv-light)" />
          <use href="#dv-chip" />
          <path d={frontEdge} stroke="#d3faff" strokeWidth="2.2" fill="none" />
        </g>
      </g>
      <g transform="translate(360 251)">
        <g className={cn(styles.layer, styles.ai)}>
          <ellipse cy="65" rx="248" ry="99" fill="url(#dv-light)" />
          <use href="#dv-side" />
          <path d={face} fill="url(#dv-core)" />
          <g transform={projection} fill="none" stroke="#9bedff">
            {etchings.map((offset) => (
              <rect
                key={offset}
                x={-106 + offset}
                y={-106 + offset}
                width={212 - offset * 2}
                height={212 - offset * 2}
                rx="28"
                strokeWidth="1"
                strokeDasharray={offset % 12 === 0 ? "2 3" : undefined}
              />
            ))}
            <circle r="60" fill="url(#dv-dots)" />
          </g>
          <path
            d={face}
            fill="url(#dv-glass)"
            fillOpacity=".27"
            stroke="#adf8ff"
            strokeWidth="2"
          />
          <path
            d={frontEdge}
            stroke="white"
            strokeWidth="1.8"
            fill="none"
            transform="translate(0 18)"
          />
        </g>
      </g>
      <g transform="translate(360 150)">
        <g className={cn(styles.layer, styles.web)}>
          <ellipse cy="78" rx="246" ry="106" fill="url(#dv-light)" />
          <use href="#dv-side" />
          <path d={face} fill="url(#dv-glass)" stroke="#efffff" strokeWidth="2.5" />
          <path
            d={face}
            fill="url(#dv-reflection)"
            stroke="url(#dv-rim)"
            strokeWidth="2"
            transform="scale(.98)"
          />
          <g transform={projection}>
            <rect
              x="-108"
              y="-108"
              width="216"
              height="216"
              rx="14"
              stroke="#c2fcff"
              strokeOpacity=".72"
              fill="none"
            />
            <rect
              x="-104"
              y="-104"
              width="208"
              height="208"
              rx="11"
              fill="url(#dv-lines)"
              opacity=".24"
            />
            <image
              href="/home/dataverse.svg"
              x="-68"
              y="-42"
              width="136"
              height="94"
              opacity=".65"
            />
            <image
              href="/home/dataverse.svg"
              x="-72"
              y="-46"
              width="136"
              height="94"
              className={styles.engraving}
            />
          </g>
          <path d={frontEdge} stroke="#efffff" strokeWidth="1.75" fill="none" />
        </g>
      </g>
    </svg>
  );
}
