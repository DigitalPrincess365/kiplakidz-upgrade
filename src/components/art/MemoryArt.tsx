import type { ReactNode } from "react";
import type { ArtKind } from "@/lib/chronicle";

function Bloom({
  cx,
  cy,
  r,
  fill,
  core,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  core: string;
}) {
  return (
    <g>
      {Array.from({ length: 8 }).map((_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        return (
          <ellipse
            key={index}
            cx={cx + Math.cos(angle) * r * 0.55}
            cy={cy + Math.sin(angle) * r * 0.55}
            rx={r * 0.52}
            ry={r * 0.42}
            transform={`rotate(${index * 45} ${cx} ${cy})`}
            fill={fill}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.34} fill={core} />
    </g>
  );
}

function Flowers() {
  return (
    <g>
      <rect width="600" height="750" fill="#fdf1f0" />
      <circle cx="300" cy="300" r="215" fill="#f9d8d6" opacity="0.55" />
      <rect y="622" width="600" height="128" fill="#f6e2e0" />
      <path
        d="M240,470 L360,470 L344,622 Q300,648 256,622 Z"
        fill="#ffffff"
        stroke="#111111"
        strokeWidth="1.2"
      />
      <path d="M300,470 C 290,400 250,320 210,268" stroke="#4a4a4a" strokeWidth="2" fill="none" />
      <path d="M300,470 C 302,380 300,290 300,206" stroke="#4a4a4a" strokeWidth="2" fill="none" />
      <path d="M302,470 C 316,400 356,330 392,286" stroke="#4a4a4a" strokeWidth="2" fill="none" />
      <ellipse
        cx="262"
        cy="360"
        rx="26"
        ry="12"
        transform="rotate(-35 262 360)"
        fill="#8c9a7c"
        opacity="0.8"
      />
      <ellipse
        cx="336"
        cy="392"
        rx="24"
        ry="11"
        transform="rotate(28 336 392)"
        fill="#8c9a7c"
        opacity="0.8"
      />
      <Bloom cx={210} cy={252} r={46} fill="#ffffff" core="#d9a5b3" />
      <Bloom cx={300} cy={186} r={54} fill="#f9d8d6" core="#b0706c" />
      <Bloom cx={396} cy={272} r={44} fill="#ffffff" core="#d9a5b3" />
      <Bloom cx={258} cy={300} r={30} fill="#f9d8d6" core="#b0706c" />
    </g>
  );
}

function Coffee() {
  return (
    <g>
      <rect width="600" height="750" fill="#f7f3f0" />
      <circle cx="300" cy="330" r="225" fill="#f9d8d6" opacity="0.5" />
      <path d="M170,530 L430,530" stroke="#111111" strokeWidth="1" opacity="0.15" />
      <ellipse
        cx="300"
        cy="524"
        rx="152"
        ry="26"
        fill="#ffffff"
        stroke="#111111"
        strokeWidth="1.2"
      />
      <path
        d="M220,398 C 220,468 240,502 300,502 C 360,502 380,468 380,398 Z"
        fill="#ffffff"
        stroke="#111111"
        strokeWidth="1.2"
      />
      <path
        d="M380,418 C 412,418 416,462 384,466"
        stroke="#111111"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M380,418 C 412,418 416,462 384,466"
        stroke="#ffffff"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="300"
        cy="398"
        rx="80"
        ry="16"
        fill="#f7f3f0"
        stroke="#111111"
        strokeWidth="1.2"
      />
      <ellipse cx="300" cy="398" rx="68" ry="12" fill="#4a2f22" />
      <path
        d="M276,330 C 264,306 288,296 278,268"
        stroke="#d9a5b3"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M314,326 C 302,300 328,290 318,260"
        stroke="#d9a5b3"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
  );
}

function Mirror() {
  return (
    <g>
      <rect width="600" height="750" fill="#f9d8d6" />
      <ellipse cx="300" cy="330" rx="178" ry="240" fill="#111111" />
      <ellipse cx="300" cy="330" rx="162" ry="224" fill="#fdf1f0" />
      <path d="M186,470 L342,168 L408,168 L252,500 Z" fill="#ffffff" opacity="0.6" />
      <ellipse cx="246" cy="286" rx="38" ry="72" fill="#f3c7c5" opacity="0.45" />
      <ellipse cx="356" cy="404" rx="26" ry="44" fill="#d9a5b3" opacity="0.3" />
      <rect x="120" y="612" width="360" height="9" fill="#111111" />
      <rect x="336" y="524" width="44" height="88" rx="8" fill="#111111" />
      <rect x="348" y="502" width="20" height="24" rx="4" fill="#111111" />
      <ellipse cx="300" cy="690" rx="150" ry="16" fill="#111111" opacity="0.08" />
    </g>
  );
}

function Books() {
  return (
    <g>
      <rect width="600" height="750" fill="#fbf7f4" />
      <circle cx="300" cy="360" r="230" fill="#ffffff" />
      <ellipse cx="300" cy="548" rx="180" ry="20" fill="#111111" opacity="0.07" />
      <g transform="translate(300 430) rotate(-4)">
        <rect x="-196" y="-118" width="392" height="62" rx="5" fill="#111111" />
        <rect x="-184" y="-46" width="368" height="58" rx="5" fill="#f9d8d6" />
        <rect x="-172" y="22" width="344" height="50" rx="5" fill="#d9a5b3" />
        <rect
          x="-160"
          y="82"
          width="320"
          height="44"
          rx="5"
          fill="#ffffff"
          stroke="#111111"
          strokeWidth="1"
        />
        <path
          d="M-160,-118 L-160,-56 M-150,-46 L-150,12 M-142,22 L-142,72 M-132,82 L-132,126"
          stroke="#c6a15b"
          strokeWidth="1.4"
        />
      </g>
      <path d="M120,600 L480,600" stroke="#111111" strokeWidth="1" opacity="0.12" />
    </g>
  );
}

function WindowLight() {
  return (
    <g>
      <rect width="600" height="750" fill="#fdf1f0" />
      <rect
        x="86"
        y="86"
        width="428"
        height="486"
        fill="#ffffff"
        stroke="#111111"
        strokeWidth="3"
      />
      <path d="M88,88 L300,88 L300,330 L88,330 Z" fill="#f9d8d6" opacity="0.85" />
      <path d="M88,88 L206,88 L88,206 Z" fill="#ffffff" opacity="0.55" />
      <path d="M300,88 L510,88 L510,330 L300,330 Z" fill="#fdf1f0" />
      <path d="M86,330 L514,330 M300,86 L300,572" stroke="#111111" strokeWidth="3" />
      <rect x="86" y="572" width="428" height="14" fill="#111111" />
      <path d="M150,572 C 158,520 150,470 176,430" stroke="#111111" strokeWidth="2" fill="none" />
      <ellipse
        cx="150"
        cy="500"
        rx="34"
        ry="13"
        transform="rotate(-38 150 500)"
        fill="#111111"
        opacity="0.9"
      />
      <ellipse
        cx="196"
        cy="452"
        rx="30"
        ry="12"
        transform="rotate(28 196 452)"
        fill="#111111"
        opacity="0.9"
      />
      <ellipse
        cx="160"
        cy="440"
        rx="26"
        ry="11"
        transform="rotate(-64 160 440)"
        fill="#111111"
        opacity="0.9"
      />
      <path d="M124,572 L188,572 L180,650 L132,650 Z" fill="#111111" />
      <path d="M0,650 L600,650 L600,750 L0,750 Z" fill="#f6e2e0" />
    </g>
  );
}

function Silk() {
  return (
    <g>
      <defs>
        <linearGradient id="silk-bg" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#fdf1f0" />
          <stop offset="55%" stopColor="#f9d8d6" />
          <stop offset="100%" stopColor="#f3c7c5" />
        </linearGradient>
      </defs>
      <rect width="600" height="750" fill="url(#silk-bg)" />
      <path
        d="M0,470 C 150,392 226,548 380,452 C 496,380 560,452 600,408 L600,750 L0,750 Z"
        fill="#f3c7c5"
      />
      <path
        d="M0,548 C 160,486 258,616 420,528 C 518,474 570,528 600,496 L600,750 L0,750 Z"
        fill="#e7b3b1"
        opacity="0.85"
      />
      <path
        d="M0,646 C 200,592 300,690 452,626 L600,594 L600,750 L0,750 Z"
        fill="#d9a5b3"
        opacity="0.9"
      />
      <path
        d="M96,0 C 120,180 92,300 118,470"
        stroke="#111111"
        strokeWidth="1"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M420,0 C 396,200 430,320 404,520"
        stroke="#ffffff"
        strokeWidth="1.4"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

function Stairs() {
  const steps = [
    { x: 52, y: 616, fill: "#fbf7f4" },
    { x: 132, y: 538, fill: "#f9d8d6" },
    { x: 212, y: 460, fill: "#fbf7f4" },
    { x: 292, y: 382, fill: "#f9d8d6" },
    { x: 372, y: 304, fill: "#fbf7f4" },
  ];
  return (
    <g>
      <rect width="600" height="750" fill="#111111" />
      <path d="M120,0 L330,0 L620,750 L300,750 Z" fill="#ffffff" opacity="0.05" />
      {steps.map((step) => (
        <g key={step.x}>
          <rect x={step.x} y={step.y} width="220" height="78" fill={step.fill} />
          <rect x={step.x} y={step.y + 78} width="220" height="26" fill="#000000" opacity="0.18" />
        </g>
      ))}
      <rect x="52" y="694" width="220" height="56" fill="#000000" opacity="0.25" />
    </g>
  );
}

const ART: Record<ArtKind, () => ReactNode> = {
  flowers: Flowers,
  coffee: Coffee,
  mirror: Mirror,
  books: Books,
  window: WindowLight,
  silk: Silk,
  stairs: Stairs,
};

export function MemoryArt({ kind, className }: { kind: ArtKind; className?: string }) {
  const Art = ART[kind] ?? Flowers;
  return (
    <svg
      viewBox="0 0 600 750"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <Art />
    </svg>
  );
}
