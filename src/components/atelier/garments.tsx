import type { ReactNode } from "react";

/**
 * Garment shapes for the muse, drawn in the same 360 × 660 space as the figure.
 * Every piece is positioned against the body landmarks:
 * shoulders y=232 · bust y=280 · waist y=336 · hip y=392 · knee y=500 · ankle y=592
 */

const SKIN_SHADOW = "#6b4029";

function PetalSlip() {
  return (
    <g>
      <path
        d="M156,244 C 168,236 192,236 204,244 C 214,258 220,278 222,300 C 226,332 225,364 221,396 C 217,432 214,468 213,502 L 147,502 C 146,468 143,432 139,396 C 135,364 134,332 138,300 C 140,278 146,258 156,244 Z"
        fill="#f3c7c5"
      />
      <path d="M160,250 C 172,244 188,244 200,250 C 190,262 170,262 160,250 Z" fill="#fbdad8" />
      <path
        d="M176,252 C 172,320 170,420 172,500"
        stroke="#e7b3b1"
        strokeWidth="1.1"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M196,254 C 200,330 202,430 200,500"
        stroke="#e7b3b1"
        strokeWidth="1.1"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M161,246 C 165,230 168,218 171,210"
        stroke="#e7b3b1"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M199,246 C 195,230 192,218 189,210"
        stroke="#e7b3b1"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M147,502 L213,502" stroke="#dda9a7" strokeWidth="2" />
    </g>
  );
}

function ObsidianTailoring() {
  return (
    <g>
      <path
        d="M145,390 L215,390 L211,470 L207,596 L187,596 L182,412 L178,412 L173,596 L153,596 L149,470 Z"
        fill="#131313"
      />
      <path d="M161,414 L158,594" stroke="#2a2a2a" strokeWidth="1" />
      <path d="M199,414 L202,594" stroke="#2a2a2a" strokeWidth="1" />
      <path
        d="M139,238 C 127,254 120,284 118,318 C 117,346 119,372 123,392 L 140,394 C 137,364 140,326 143,298 C 145,272 150,252 157,240 Z"
        fill="#161616"
      />
      <path
        d="M221,238 C 233,254 240,284 242,318 C 243,346 241,372 237,392 L 220,394 C 223,364 220,326 217,298 C 215,272 210,252 203,240 Z"
        fill="#161616"
      />
      <path
        d="M152,232 L208,232 C 222,238 230,256 232,278 C 235,306 230,334 226,358 L 224,404 L 136,404 L 134,358 C 130,334 125,306 128,278 C 130,256 138,238 152,232 Z"
        fill="#161616"
      />
      <path d="M168,236 L192,236 L180,308 Z" fill="#8a5942" />
      <path d="M168,236 L180,308 L154,262 Z" fill="#232323" />
      <path d="M192,236 L180,308 L206,262 Z" fill="#232323" />
      <path d="M180,308 L180,404" stroke="#2c2c2c" strokeWidth="1.2" />
      <circle cx="180" cy="332" r="2.4" fill="#c6a15b" />
      <rect x="136" y="348" width="88" height="10" fill="#0d0d0d" />
      <rect x="174" y="348" width="12" height="10" fill="none" stroke="#c6a15b" strokeWidth="1.2" />
    </g>
  );
}

function CorsetPleats() {
  return (
    <g>
      <path
        d="M147,330 C 138,356 130,398 126,448 C 124,478 124,502 126,524 L 234,524 C 236,502 236,478 234,448 C 230,398 222,356 213,330 C 192,344 168,344 147,330 Z"
        fill="#f5d9d7"
      />
      {[152, 164, 176, 188, 200].map((x, index) => (
        <path
          key={x}
          d={`M${x},338 L${x + (index - 2) * 8},522`}
          stroke="#e9bdbc"
          strokeWidth="1"
          fill="none"
        />
      ))}
      <path
        d="M151,248 C 162,240 198,240 209,248 C 215,272 217,300 213,330 C 200,342 160,342 147,330 C 143,300 145,272 151,248 Z"
        fill="#161616"
      />
      {[160, 172, 188, 200].map((x) => (
        <path key={x} d={`M${x},254 L${x},330`} stroke="#2e2e2e" strokeWidth="1" />
      ))}
      <path
        d="M151,248 C 162,240 198,240 209,248 C 198,258 188,260 180,253 C 172,260 162,258 151,248 Z"
        fill="#0d0d0d"
      />
      <path
        d="M172,266 L188,296 M188,266 L172,296 M172,296 L188,326 M188,296 L172,326"
        stroke="#3a3a3a"
        strokeWidth="1"
      />
      <path d="M147,326 L213,326" stroke="#f3c7c5" strokeWidth="3" />
    </g>
  );
}

function RoseKnitSet() {
  return (
    <g>
      <path d="M140,352 L220,352 L226,470 L228,510 L132,510 L134,470 Z" fill="#c48d9d" />
      <path
        d="M141,238 C 128,254 121,284 119,318 C 118,346 120,372 124,392 L 141,394 C 138,364 141,326 144,298 C 146,272 151,252 158,240 Z"
        fill="#d9a5b3"
      />
      <path
        d="M219,238 C 232,254 239,284 241,318 C 242,346 240,372 236,392 L 219,394 C 222,364 219,326 216,298 C 214,272 209,252 202,240 Z"
        fill="#d9a5b3"
      />
      <path
        d="M150,234 L210,234 C 224,242 232,262 234,288 C 236,314 231,338 227,358 L 133,358 C 129,338 124,314 126,288 C 128,262 136,242 150,234 Z"
        fill="#d9a5b3"
      />
      <path d="M133,356 L227,356" stroke="#c48d9d" strokeWidth="3" />
      <path d="M163,236 C 170,248 190,248 197,236" stroke="#c48d9d" strokeWidth="2" fill="none" />
      <path
        d="M150,300 C 170,306 190,306 210,300"
        stroke="#c48d9d"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
    </g>
  );
}

function SilkKimono() {
  return (
    <g>
      <path
        d="M132,240 C 118,272 110,320 108,372 L 104,432 L 140,432 C 138,382 140,320 144,268 Z"
        fill="#ffffff"
        fillOpacity="0.72"
        stroke="#111111"
        strokeWidth="0.8"
      />
      <path
        d="M228,240 C 242,272 250,320 252,372 L 256,432 L 220,432 C 222,382 220,320 216,268 Z"
        fill="#ffffff"
        fillOpacity="0.72"
        stroke="#111111"
        strokeWidth="0.8"
      />
      <path
        d="M158,234 C 146,240 136,258 132,284 C 128,314 128,346 130,382 L 134,472 L 176,472 L 176,238 Z"
        fill="#ffffff"
        fillOpacity="0.72"
        stroke="#111111"
        strokeWidth="0.8"
      />
      <path
        d="M202,234 C 214,240 224,258 228,284 C 232,314 232,346 230,382 L 226,472 L 184,472 L 184,238 Z"
        fill="#ffffff"
        fillOpacity="0.72"
        stroke="#111111"
        strokeWidth="0.8"
      />
      <rect x="128" y="340" width="104" height="22" fill="#111111" />
      <path d="M128,351 L232,351" stroke="#f3c7c5" strokeWidth="1.4" />
    </g>
  );
}

function CroppedBlazer() {
  return (
    <g>
      <path
        d="M138,236 C 128,250 122,272 120,296 L 118,320 L 136,322 C 136,300 140,272 144,254 Z"
        fill="#101010"
      />
      <path
        d="M222,236 C 232,250 238,272 240,296 L 242,320 L 224,322 C 224,300 220,272 216,254 Z"
        fill="#101010"
      />
      <path
        d="M150,232 L210,232 C 222,238 230,256 232,278 C 234,302 230,322 228,338 L 132,338 C 130,322 126,302 128,278 C 130,256 138,238 150,232 Z"
        fill="#101010"
      />
      <path d="M166,236 L180,292 L152,258 Z" fill="#1e1e1e" />
      <path d="M194,236 L180,292 L208,258 Z" fill="#1e1e1e" />
      <path d="M180,292 L180,338" stroke="#2a2a2a" strokeWidth="1.2" />
    </g>
  );
}

function GoldHoops() {
  return (
    <g fill="none" stroke="#c6a15b" strokeWidth="2.2">
      <circle cx="125" cy="150" r="12" />
      <circle cx="235" cy="150" r="12" />
      <circle cx="125" cy="134" r="2" fill="#c6a15b" />
      <circle cx="235" cy="134" r="2" fill="#c6a15b" />
    </g>
  );
}

function PearlStrand() {
  const pearls = [
    [156, 232],
    [162, 242],
    [170, 250],
    [180, 254],
    [190, 250],
    [198, 242],
    [204, 232],
  ];
  return (
    <g>
      {pearls.map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="3.2"
          fill="#faf6f0"
          stroke="#e3d5cc"
          strokeWidth="0.7"
        />
      ))}
    </g>
  );
}

function WristCuff() {
  return (
    <g fill="#c6a15b">
      <ellipse cx="129" cy="404" rx="7.5" ry="4.5" />
      <ellipse cx="231" cy="404" rx="7.5" ry="4.5" />
    </g>
  );
}

function SilkWrap() {
  return (
    <g>
      <path
        d="M123,136 C 121,94 148,50 180,50 C 212,50 239,94 237,136 C 228,122 212,110 196,106 C 190,120 170,120 164,106 C 148,110 132,122 123,136 Z"
        fill="#f3c7c5"
      />
      <path d="M140,110 C 150,96 166,88 180,86" stroke="#e7b3b1" strokeWidth="1.2" fill="none" />
      <path d="M220,110 C 210,96 194,88 180,86" stroke="#e7b3b1" strokeWidth="1.2" fill="none" />
      <path
        d="M180,86 C 176,104 176,118 178,130"
        stroke="#e7b3b1"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <circle cx="241" cy="126" r="9" fill="#e7b3b1" />
      <path
        d="M246,132 C 252,140 254,150 252,160 L 244,158 C 246,148 245,140 241,134 Z"
        fill="#e7b3b1"
      />
    </g>
  );
}

function WideBrim() {
  return (
    <g>
      <ellipse cx="180" cy="122" rx="88" ry="20" fill="#111111" />
      <path d="M141,122 C 143,84 152,66 180,64 C 208,66 217,84 219,122 Z" fill="#171717" />
      <rect x="143" y="104" width="74" height="9" fill="#d9a5b3" />
      <ellipse
        cx="180"
        cy="122"
        rx="88"
        ry="20"
        fill="none"
        stroke="#000000"
        strokeWidth="0.6"
        opacity="0.5"
      />
    </g>
  );
}

function StrappyHeels() {
  return (
    <g>
      <path d="M149,598 L172,598 L174,610 L168,616 L162,606 L149,606 Z" fill="#1a1a1a" />
      <path d="M188,598 L211,598 L211,606 L198,606 L192,616 L186,610 Z" fill="#1a1a1a" />
      <path d="M150,600 L172,600" stroke="#c6a15b" strokeWidth="1" />
      <path d="M188,600 L210,600" stroke="#c6a15b" strokeWidth="1" />
    </g>
  );
}

const GARMENTS: Record<string, () => ReactNode> = {
  "petal-slip": PetalSlip,
  "obsidian-tailoring": ObsidianTailoring,
  "corset-pleats": CorsetPleats,
  "knit-set": RoseKnitSet,
  kimono: SilkKimono,
  "cropped-blazer": CroppedBlazer,
  "gold-hoops": GoldHoops,
  "pearl-strand": PearlStrand,
  "wrist-cuff": WristCuff,
  "silk-wrap": SilkWrap,
  "wide-brim": WideBrim,
  "strappy-heels": StrappyHeels,
};

export function Garment({ id }: { id: string }) {
  const render = GARMENTS[id];
  if (!render) return null;
  return (
    <g className="materialize" style={{ transformBox: "fill-box" }}>
      {render()}
    </g>
  );
}

export { SKIN_SHADOW };
