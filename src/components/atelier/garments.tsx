import type { ReactNode } from "react";

/**
 * Garment shapes for the muse, drawn in the same 360 × 660 space as the figure.
 * Every piece is positioned against the body landmarks:
 * shoulders y=232 · bust y=280 · waist y=336 · hip y=392 · knee y=500 · ankle y=592
 *
 * The palette is the site's: blush satin, ivory lace, obsidian silk, brushed gold.
 * Fabric gradients and the lace patterns live in MuseFigure's <defs>.
 */

const SKIN_SHADOW = "#6b4029";

/** A run of tiny pearls along a path — the edge of every sweetheart neckline. */
function Beaded({
  d,
  color = "#fff7f6",
  width = 4.4,
}: {
  d: string;
  color?: string;
  width?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray="0.1 6.2"
    />
  );
}

function PetalSlip() {
  const body =
    "M157,246 C 163,262 171,270 180,270 C 189,270 197,262 203,246 C 213,258 219,278 221,300 C 225,332 225,362 221,394 C 217,432 215,470 214,502 L 146,502 C 145,470 143,432 139,394 C 135,362 135,332 139,300 C 141,278 147,258 157,246 Z";
  const neckline = "M157,246 C 163,262 171,270 180,270 C 189,270 197,262 203,246";

  return (
    <g>
      <path d={body} fill="url(#satinPetal)" />
      <path d={body} fill="url(#lacePetal)" opacity="0.4" />
      {/* satin sheen */}
      <path
        d="M154,258 C 148,296 148,352 152,406"
        stroke="#ffffff"
        strokeWidth="6"
        opacity="0.16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M200,262 C 207,300 208,354 205,402"
        stroke="#ffffff"
        strokeWidth="3"
        opacity="0.12"
        strokeLinecap="round"
        fill="none"
      />
      {/* bias folds */}
      <path
        d="M176,290 C 172,350 171,430 172,498"
        stroke="#e7b3b9"
        strokeWidth="1"
        fill="none"
        opacity="0.65"
      />
      <path
        d="M192,292 C 196,360 198,440 197,498"
        stroke="#e7b3b9"
        strokeWidth="1"
        fill="none"
        opacity="0.65"
      />
      {/* lace at the neckline and hem */}
      <Beaded d={neckline} />
      <path d="M146,494 C 160,500 200,500 214,494" stroke="#e9b8be" strokeWidth="1.2" fill="none" />
      <Beaded d="M146,502 C 160,508 200,508 214,502" />
      {/* satin straps, pearl tips */}
      <path
        d="M157,247 C 155,238 154,234 153,231"
        stroke="#f5c1c7"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M203,247 C 205,238 206,234 207,231"
        stroke="#f5c1c7"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="153" cy="232" r="2" fill="url(#pearl)" />
      <circle cx="207" cy="232" r="2" fill="url(#pearl)" />
    </g>
  );
}

function NoirPeplum() {
  return (
    <g>
      {/* blush satin skirt */}
      <path
        d="M139,338 C 137,360 134,410 131,462 L 130,478 C 148,486 212,486 230,478 L 229,462 C 226,410 223,360 221,338 Z"
        fill="url(#satinPetal)"
      />
      <path
        d="M150,344 C 146,394 144,440 143,474"
        stroke="#f9ccd2"
        strokeWidth="1.4"
        fill="none"
        opacity="0.8"
      />
      <path d="M180,342 L180,482" stroke="#e3a3ae" strokeWidth="1" fill="none" opacity="0.55" />
      <path
        d="M210,344 C 214,394 216,440 217,474"
        stroke="#f9ccd2"
        strokeWidth="1.4"
        fill="none"
        opacity="0.8"
      />
      <path d="M130,478 C 148,486 212,486 230,478" stroke="#dd9aa7" strokeWidth="1.6" fill="none" />

      {/* black satin top, high neck, sleeveless */}
      <path
        d="M166,216 C 170,210 190,210 194,216 C 202,226 210,246 214,266 C 219,288 222,310 223,332 C 223,340 221,344 218,344 L 142,344 C 139,344 137,340 137,332 C 138,310 141,288 146,266 C 150,246 158,226 166,216 Z"
        fill="url(#satinNoir)"
      />
      <path
        d="M158,242 C 151,276 148,310 148,340"
        stroke="#ffffff"
        strokeWidth="6"
        opacity="0.12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M196,246 C 203,280 207,312 208,340"
        stroke="#ffffff"
        strokeWidth="3"
        opacity="0.09"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M167,217 C 173,222 187,222 193,217" stroke="#4a4443" strokeWidth="1.1" fill="none" />

      {/* peplum */}
      <path
        d="M139,336 C 133,352 128,370 126,388 C 148,396 212,396 234,388 C 232,370 227,352 221,336 Z"
        fill="url(#satinNoir)"
      />
      <path d="M126,388 C 148,396 212,396 234,388" stroke="#3d3837" strokeWidth="1.2" fill="none" />
      <path d="M139,338 C 133,354 129,370 127,386" stroke="#4a4443" strokeWidth="1" fill="none" />
      <path d="M221,338 C 227,354 231,370 233,386" stroke="#4a4443" strokeWidth="1" fill="none" />

      {/* gold buckle at the waist */}
      <rect
        x="171"
        y="334"
        width="18"
        height="11"
        rx="2"
        fill="none"
        stroke="url(#goldSheen)"
        strokeWidth="2"
      />
      <path d="M180,334 L180,345" stroke="url(#goldSheen)" strokeWidth="1" />
    </g>
  );
}

function CorsetPleats() {
  const skirt =
    "M147,330 C 138,356 130,398 126,448 C 124,478 124,502 126,524 L 234,524 C 236,502 236,478 234,448 C 230,398 222,356 213,330 C 192,344 168,344 147,330 Z";
  const bodice =
    "M150,250 C 155,264 163,272 171,270 C 176,269 178,267 180,271 C 182,267 184,269 189,270 C 197,272 205,264 210,250 C 216,274 218,302 214,332 C 200,344 160,344 146,332 C 142,302 144,274 150,250 Z";
  const neckline =
    "M150,250 C 155,264 163,272 171,270 C 176,269 178,267 180,271 C 182,267 184,269 189,270 C 197,272 205,264 210,250";

  return (
    <g>
      <path d={skirt} fill="url(#satinPetal)" />
      <path d={skirt} fill="url(#lacePetal)" opacity="0.28" />
      {[152, 164, 176, 188, 200].map((x, index) => (
        <path
          key={x}
          d={`M${x},338 L${x + (index - 2) * 8},522`}
          stroke="#e9b8be"
          strokeWidth="1"
          fill="none"
        />
      ))}
      <path d={bodice} fill="url(#satinRose)" />
      <path d={bodice} fill="url(#lacePetal)" opacity="0.38" />
      {[160, 172, 188, 200].map((x) => (
        <path key={x} d={`M${x},258 L${x},332`} stroke="#c47c8d" strokeWidth="1" opacity="0.8" />
      ))}
      <Beaded d={neckline} />
      <path d="M147,330 L213,330" stroke="#f3c7c5" strokeWidth="3" />
      {/* a small satin bow at the waist */}
      <path
        d="M180,336 C 172,330 164,332 166,340 C 168,346 176,344 180,338 C 184,344 192,346 194,340 C 196,332 188,330 180,336 Z"
        fill="#e7a4b0"
      />
      <circle cx="180" cy="337" r="2.6" fill="url(#goldSheen)" />
    </g>
  );
}

function LaceGown() {
  const gown =
    "M148,246 C 156,268 164,276 180,278 C 196,276 204,268 212,246 C 220,262 226,286 227,316 C 228,330 226,336 222,340 C 228,392 238,480 244,556 C 246,580 247,598 247,612 L 113,612 C 113,598 114,580 116,556 C 122,480 132,392 138,340 C 134,336 132,330 133,316 C 134,286 140,262 148,246 Z";
  const neckline = "M148,246 C 156,268 164,276 180,278 C 196,276 204,268 212,246";

  return (
    <g>
      <path d={gown} fill="url(#satinPetal)" />
      <path d={gown} fill="url(#laceIvory)" opacity="0.65" />
      {/* satin sheen down the skirt */}
      <path
        d="M162,340 C 150,420 138,520 132,608"
        stroke="#ffffff"
        strokeWidth="10"
        opacity="0.16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M200,344 C 212,424 222,520 228,608"
        stroke="#ffffff"
        strokeWidth="5"
        opacity="0.12"
        strokeLinecap="round"
        fill="none"
      />
      {/* folds */}
      <path
        d="M176,348 C 168,440 162,530 160,608"
        stroke="#e5a9b2"
        strokeWidth="1.1"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M190,350 C 198,444 204,532 206,608"
        stroke="#e5a9b2"
        strokeWidth="1.1"
        fill="none"
        opacity="0.6"
      />
      {/* waist sash */}
      <path
        d="M136,334 C 156,342 204,342 224,334 L 223,348 C 204,356 156,356 137,348 Z"
        fill="#e7a2ae"
      />
      <path
        d="M180,346 C 172,340 164,342 166,350 C 168,356 176,354 180,348 C 184,354 192,356 194,350 C 196,342 188,340 180,346 Z"
        fill="#f3bcc4"
      />
      <Beaded d={neckline} color="#fffaf9" width={4.6} />
      <Beaded d="M113,608 C 140,616 220,616 247,608" color="#fffaf9" width={5} />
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
      {/* lace at the collar and hem */}
      <Beaded d="M163,236 C 170,248 190,248 197,236" color="#fbeef1" width={3.4} />
      <Beaded d="M133,508 C 162,514 200,514 227,508" color="#fbeef1" width={4} />
      <path
        d="M150,300 C 170,306 190,306 210,300"
        stroke="#c48d9d"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      {/* satin ribbon at the waist */}
      <path d="M133,356 L227,356" stroke="#e7b6c1" strokeWidth="1.4" />
      <path
        d="M180,354 C 173,348 166,350 168,357 C 170,362 177,360 180,355 C 183,360 190,362 192,357 C 194,350 187,348 180,354 Z"
        fill="#e7b6c1"
      />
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
      {/* lace camisole beneath the open jacket */}
      <path d="M168,236 L192,236 L180,308 Z" fill="#f8d9dd" />
      <path d="M168,236 L192,236 L180,308 Z" fill="url(#laceIvory)" opacity="0.7" />
      {/* satin lapels */}
      <path d="M168,236 L180,308 L154,262 Z" fill="url(#satinNoir)" />
      <path d="M192,236 L180,308 L206,262 Z" fill="url(#satinNoir)" />
      <path d="M160,252 L174,282" stroke="#4a4443" strokeWidth="1" opacity="0.8" />
      <path d="M200,252 L186,282" stroke="#4a4443" strokeWidth="1" opacity="0.8" />
      <path d="M180,308 L180,404" stroke="#2c2c2c" strokeWidth="1.2" />
      <circle cx="180" cy="332" r="2.4" fill="url(#goldSheen)" />
      <rect x="136" y="348" width="88" height="10" fill="#0d0d0d" />
      <rect
        x="174"
        y="348"
        width="12"
        height="10"
        fill="none"
        stroke="url(#goldSheen)"
        strokeWidth="1.2"
      />
    </g>
  );
}

function SilkKimono() {
  return (
    <g>
      <path
        d="M132,240 C 118,272 110,320 108,372 L 104,432 L 140,432 C 138,382 140,320 144,268 Z"
        fill="url(#satinIvory)"
        fillOpacity="0.9"
        stroke="#e3c7c2"
        strokeWidth="0.8"
      />
      <path
        d="M228,240 C 242,272 250,320 252,372 L 256,432 L 220,432 C 222,382 220,320 216,268 Z"
        fill="url(#satinIvory)"
        fillOpacity="0.9"
        stroke="#e3c7c2"
        strokeWidth="0.8"
      />
      <path
        d="M158,234 C 146,240 136,258 132,284 C 128,314 128,346 130,382 L 134,472 L 176,472 L 176,238 Z"
        fill="url(#satinIvory)"
        fillOpacity="0.92"
        stroke="#e3c7c2"
        strokeWidth="0.8"
      />
      <path
        d="M202,234 C 214,240 224,258 228,284 C 232,314 232,346 230,382 L 226,472 L 184,472 L 184,238 Z"
        fill="url(#satinIvory)"
        fillOpacity="0.92"
        stroke="#e3c7c2"
        strokeWidth="0.8"
      />
      {/* lace down the front edges */}
      <Beaded d="M176,238 L176,470" color="#e9cfca" width={3.6} />
      <Beaded d="M184,238 L184,470" color="#e9cfca" width={3.6} />
      <Beaded d="M106,430 L140,430" color="#e9cfca" width={3.6} />
      <Beaded d="M220,430 L254,430" color="#e9cfca" width={3.6} />
      {/* satin obi */}
      <rect x="128" y="340" width="104" height="22" fill="url(#satinNoir)" />
      <path d="M128,351 L232,351" stroke="#f3c7c5" strokeWidth="1.4" />
      <path
        d="M180,362 C 172,356 164,358 166,365 C 168,371 176,369 180,364 C 184,369 192,371 194,365 C 196,358 188,356 180,362 Z"
        fill="#f3c7c5"
      />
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
      {/* satin lapels catch the light */}
      <path d="M166,236 L180,292 L152,258 Z" fill="url(#satinNoir)" />
      <path d="M194,236 L180,292 L208,258 Z" fill="url(#satinNoir)" />
      <path d="M158,250 L172,278" stroke="#4f4948" strokeWidth="1" opacity="0.9" />
      <path d="M202,250 L188,278" stroke="#4f4948" strokeWidth="1" opacity="0.9" />
      <path d="M180,292 L180,338" stroke="#2a2a2a" strokeWidth="1.2" />
    </g>
  );
}

function GoldHoops() {
  return (
    <g fill="none" stroke="url(#goldSheen)" strokeWidth="2.2">
      <circle cx="125" cy="150" r="12" />
      <circle cx="235" cy="150" r="12" />
      <circle cx="125" cy="134" r="2" fill="url(#goldSheen)" />
      <circle cx="235" cy="134" r="2" fill="url(#goldSheen)" />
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
          r="3.4"
          fill="url(#pearl)"
          stroke="#e3d5cc"
          strokeWidth="0.7"
        />
      ))}
      <circle cx="180" cy="258" r="3.9" fill="url(#pearl)" stroke="#e3d5cc" strokeWidth="0.7" />
    </g>
  );
}

function PearlDrops() {
  return (
    <g>
      <path d="M125,149 L125,158" stroke="#c6a15b" strokeWidth="1" />
      <path d="M235,149 L235,158" stroke="#c6a15b" strokeWidth="1" />
      <circle cx="125" cy="161" r="3.6" fill="url(#pearl)" stroke="#e0cfc6" strokeWidth="0.5" />
      <circle cx="235" cy="161" r="3.6" fill="url(#pearl)" stroke="#e0cfc6" strokeWidth="0.5" />
    </g>
  );
}

function WristCuff() {
  return (
    <g fill="url(#goldSheen)">
      <ellipse cx="129" cy="404" rx="7.5" ry="4.5" />
      <ellipse cx="231" cy="404" rx="7.5" ry="4.5" />
    </g>
  );
}

function PetalPurse() {
  return (
    <g>
      <path
        d="M223,416 C 222,406 228,401 234,401 C 240,401 246,406 245,416"
        fill="none"
        stroke="url(#goldSheen)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M216,430 C 216,420 252,420 252,430 L 254,464 C 254,472 246,477 234,477 C 222,477 214,472 214,464 Z"
        fill="url(#satinPetal)"
      />
      <path d="M216,430 C 220,425 248,425 252,430" stroke="#e2a3ad" strokeWidth="1.2" fill="none" />
      <path
        d="M222,434 C 221,448 221,460 223,470"
        stroke="#ffffff"
        strokeWidth="4"
        opacity="0.18"
        strokeLinecap="round"
        fill="none"
      />
      <rect
        x="228"
        y="440"
        width="12"
        height="9"
        rx="2"
        fill="none"
        stroke="url(#goldSheen)"
        strokeWidth="1.8"
      />
    </g>
  );
}

function SilkWrap() {
  return (
    <g>
      <path
        d="M123,136 C 121,94 148,50 180,50 C 212,50 239,94 237,136 C 228,122 212,110 196,106 C 190,120 170,120 164,106 C 148,110 132,122 123,136 Z"
        fill="url(#satinPetal)"
      />
      <path
        d="M140,110 C 150,96 166,88 180,86"
        stroke="#ffffff"
        strokeWidth="3"
        opacity="0.25"
        fill="none"
      />
      <path
        d="M220,110 C 210,96 194,88 180,86"
        stroke="#ffffff"
        strokeWidth="2"
        opacity="0.2"
        fill="none"
      />
      <path
        d="M180,86 C 176,104 176,118 178,130"
        stroke="#e7b3b1"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      <circle cx="241" cy="126" r="9" fill="url(#satinPetal)" />
      <path
        d="M246,132 C 252,140 254,150 252,160 L 244,158 C 246,148 245,140 241,134 Z"
        fill="url(#satinPetal)"
      />
    </g>
  );
}

function LaceVeil() {
  return (
    <g>
      <path
        d="M122,140 C 118,92 146,46 180,44 C 214,46 242,92 238,140 C 226,124 210,114 194,110 C 188,124 172,124 166,110 C 150,114 134,124 122,140 Z"
        fill="url(#satinIvory)"
      />
      <path
        d="M122,140 C 118,92 146,46 180,44 C 214,46 242,92 238,140 C 226,124 210,114 194,110 C 188,124 172,124 166,110 C 150,114 134,124 122,140 Z"
        fill="url(#laceIvory)"
        opacity="0.9"
      />
      <Beaded
        d="M122,140 C 134,124 150,114 166,110 C 172,124 188,124 194,110 C 210,114 226,124 238,140"
        color="#fffaf9"
        width={4.6}
      />
      <path
        d="M126,144 C 124,168 126,188 132,204"
        stroke="#f4e6e0"
        strokeWidth="1.4"
        opacity="0.85"
        fill="none"
      />
      <path
        d="M234,144 C 236,168 234,188 228,204"
        stroke="#f4e6e0"
        strokeWidth="1.4"
        opacity="0.85"
        fill="none"
      />
      <circle cx="180" cy="52" r="2.6" fill="url(#pearl)" />
    </g>
  );
}

function WideBrim() {
  return (
    <g>
      <ellipse cx="180" cy="122" rx="88" ry="20" fill="#111111" />
      <path d="M141,122 C 143,84 152,66 180,64 C 208,66 217,84 219,122 Z" fill="#171717" />
      <rect x="143" y="104" width="74" height="9" fill="url(#satinRose)" />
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
      <path d="M150,600 L172,600" stroke="url(#goldSheen)" strokeWidth="1" />
      <path d="M188,600 L210,600" stroke="url(#goldSheen)" strokeWidth="1" />
    </g>
  );
}

function SatinSlippers() {
  return (
    <g>
      <path
        d="M147,598 C 150,593 164,590 173,595 C 174,602 169,610 161,613 L 148,606 Z"
        fill="url(#satinPetal)"
      />
      <path
        d="M213,598 C 210,593 196,590 187,595 C 186,602 191,610 199,613 L 212,606 Z"
        fill="url(#satinPetal)"
      />
      <path d="M148,606 L161,613" stroke="#c47c8d" strokeWidth="1.4" />
      <path d="M212,606 L199,613" stroke="#c47c8d" strokeWidth="1.4" />
      {/* little satin bows at the toe */}
      <path
        d="M166,595 C 163,591 159,592 160,596 C 161,599 165,598 166,596 C 167,598 171,599 172,596 C 173,592 169,591 166,595 Z"
        fill="#e7a4b0"
      />
      <path
        d="M194,595 C 191,591 187,592 188,596 C 189,599 193,598 194,596 C 195,598 199,599 200,596 C 201,592 197,591 194,595 Z"
        fill="#e7a4b0"
      />
    </g>
  );
}

const GARMENTS: Record<string, () => ReactNode> = {
  "petal-slip": PetalSlip,
  "noir-peplum": NoirPeplum,
  "corset-pleats": CorsetPleats,
  "lace-gown": LaceGown,
  "knit-set": RoseKnitSet,
  "obsidian-tailoring": ObsidianTailoring,
  kimono: SilkKimono,
  "cropped-blazer": CroppedBlazer,
  "gold-hoops": GoldHoops,
  "pearl-strand": PearlStrand,
  "pearl-drops": PearlDrops,
  "wrist-cuff": WristCuff,
  "petal-purse": PetalPurse,
  "silk-wrap": SilkWrap,
  "lace-veil": LaceVeil,
  "wide-brim": WideBrim,
  "strappy-heels": StrappyHeels,
  "satin-slippers": SatinSlippers,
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
