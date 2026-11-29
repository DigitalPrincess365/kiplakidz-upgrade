import { Garment } from "./garments";
import type { Outfit } from "@/lib/wardrobe";

type MuseFigureProps = {
  outfit: Outfit;
  className?: string;
  breathing?: boolean;
};

const FACE =
  "M180,48 C 213,48 237,74 238,108 C 239,132 231,156 216,172 C 205,183 193,190 180,190 C 167,190 155,183 144,172 C 129,156 121,132 122,108 C 123,74 147,48 180,48 Z";

const ARM = "M152,238 C 130,236 110,222 102,206 C 94,190 96,168 108,152 C 116,141 124,131 128,120";

const LEG =
  "M142,392 L178,392 L176,468 C 175,508 173,556 171,592 L150,592 C 148,556 146,508 144,468 Z";

const FOOT = "M150,592 C 154,594 166,594 171,592 L 168,606 C 160,608 152,606 149,602 Z";

const LASHES: Array<[number, number, number, number, number]> = [
  [150, 120, 147, 110.5, 1.9],
  [154, 117.4, 151, 107.5, 1.8],
  [158, 115.9, 155, 105.5, 1.7],
  [162, 115, 160, 104.5, 1.7],
  [166, 115.6, 165, 105.5, 1.6],
  [170, 117.2, 170, 108, 1.5],
  [173, 119.6, 174, 111, 1.4],
];

const FINGERS: Array<[number, number, number, number]> = [
  [126, 118, 124, 106],
  [130, 117, 129, 104],
  [134, 117.5, 134, 105],
  [137.5, 119, 138.5, 108],
];

const LOWER_LASHES: Array<[number, number, number, number]> = [
  [151, 130.5, 149.4, 134.6],
  [155, 132.4, 154, 136.6],
  [159, 133.4, 158.6, 137.4],
];

const FRECKLES: Array<[number, number, number, number]> = [
  [166, 142.5, 1.1, 0.34],
  [171, 140.5, 0.8, 0.3],
  [175.5, 142, 0.9, 0.32],
  [184, 142.2, 0.85, 0.3],
  [189, 140.6, 1, 0.34],
  [194, 143, 0.95, 0.3],
  [169.5, 147, 0.75, 0.26],
  [174, 149.5, 0.7, 0.24],
  [187, 149.6, 0.75, 0.24],
  [192, 147.2, 0.8, 0.26],
  [157, 145.5, 0.8, 0.28],
  [203, 145.8, 0.85, 0.28],
  [161, 151, 0.65, 0.2],
  [199, 151, 0.7, 0.2],
];

/** One eye: socket shadow, gold shimmer lid, glossy iris, fanned lashes. */
function Eye() {
  return (
    <g>
      <ellipse
        cx="161"
        cy="121"
        rx="17"
        ry="11"
        fill="#41230f"
        opacity="0.2"
        filter="url(#blur6)"
      />

      {/* gold shimmer lid, softly feathered */}
      <path
        d="M146,126 C 149,108 171,103 178,121 C 170,112 154,113 146,126 Z"
        fill="url(#goldLid)"
        opacity="0.92"
      />
      <path
        d="M147,122 C 151,112 165,108 174,117"
        stroke="#f6d488"
        strokeWidth="2.2"
        fill="none"
        opacity="0.55"
        filter="url(#blur2)"
        strokeLinecap="round"
      />
      <g fill="#fff3cf">
        <circle cx="152" cy="118" r="0.8" opacity="0.75" />
        <circle cx="158" cy="114.5" r="0.7" opacity="0.6" />
        <circle cx="165" cy="113" r="0.65" opacity="0.5" />
        <circle cx="171" cy="115" r="0.6" opacity="0.4" />
      </g>
      {/* terracotta crease */}
      <path
        d="M147,111 C 154,100 170,99 177,111"
        stroke="#8f4a2c"
        strokeWidth="3.8"
        fill="none"
        opacity="0.42"
        filter="url(#blur2)"
        strokeLinecap="round"
      />

      {/* sclera */}
      <path d="M146,127 C 151,113 171,112 177,126 C 170,134 154,134 146,127 Z" fill="#fdf5ef" />
      {/* lid shadow falling on the eyeball */}
      <path
        d="M146,127 C 151,113 171,112 177,126 C 171,118 152,118 146,127 Z"
        fill="#4a2a18"
        opacity="0.34"
        filter="url(#blur2)"
      />

      <g clipPath="url(#eyeClip)">
        <circle cx="161.5" cy="125" r="6.5" fill="url(#iris)" />
        <g stroke="#c9945c" strokeWidth="0.42" opacity="0.22">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => (
            <line
              key={angle}
              x1="161.5"
              y1="125"
              x2="161.5"
              y2="119"
              transform={`rotate(${angle} 161.5 125)`}
            />
          ))}
        </g>
        <circle
          cx="161.5"
          cy="125"
          r="6.5"
          fill="none"
          stroke="#1f0f06"
          strokeWidth="1.3"
          opacity="0.85"
        />
        <circle cx="161.5" cy="125" r="2.9" fill="#120804" />
        <circle
          cx="161.5"
          cy="125"
          r="2.9"
          fill="none"
          stroke="#000000"
          strokeWidth="0.7"
          opacity="0.5"
        />
      </g>

      {/* catchlights */}
      <ellipse
        cx="159.1"
        cy="122.3"
        rx="2.2"
        ry="1.9"
        fill="#ffffff"
        opacity="0.92"
        filter="url(#blur1)"
      />
      <circle cx="164" cy="128" r="0.85" fill="#ffffff" opacity="0.55" />
      <path
        d="M157.5,127.5 C 160,129.4 164,129.4 166,127.4"
        stroke="#ffffff"
        strokeWidth="0.7"
        fill="none"
        opacity="0.3"
      />

      {/* lash line + wing */}
      <path
        d="M145,127 C 151,111 172,110 178,125"
        stroke="#1a0e07"
        strokeWidth="3.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M145,127 C 140,124.5 136,122 133,119"
        stroke="#1a0e07"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M149,121 C 155,116 168,115 175,121"
        stroke="#e9a58f"
        strokeWidth="0.7"
        fill="none"
        opacity="0.35"
      />

      {/* fanned lashes */}
      {LASHES.map(([x1, y1, x2, y2, width]) => (
        <path
          key={`${x1}-${y1}`}
          d={`M${x1},${y1} Q ${(x1 + x2) / 2 - 0.6},${(y1 + y2) / 2} ${x2},${y2}`}
          stroke="#1a0e07"
          strokeWidth={width}
          fill="none"
          strokeLinecap="round"
        />
      ))}
      {LOWER_LASHES.map(([x1, y1, x2, y2]) => (
        <path
          key={`low-${x1}`}
          d={`M${x1},${y1} L ${x2},${y2}`}
          stroke="#1a0e07"
          strokeWidth="0.9"
          opacity="0.65"
          strokeLinecap="round"
        />
      ))}
      {/* wet line along the lower lid */}
      <path
        d="M151,131 C 158,134.6 168,134.2 174,130"
        stroke="#f6cfae"
        strokeWidth="0.8"
        fill="none"
        opacity="0.3"
      />
    </g>
  );
}

/** A tapered brow with a few hairs. */
function Brow() {
  return (
    <g>
      <path
        d="M143,106 C 150,96 165,92.5 176,99 C 165,97 152,100 143,106 Z"
        fill="#2a160d"
        opacity="0.9"
      />
      <path
        d="M143,106 C 150,96 165,92.5 176,99"
        stroke="#2a160d"
        strokeWidth="1.6"
        fill="none"
        opacity="0.35"
        filter="url(#blur1)"
      />
      {[
        "M150,101 C 155,98 160,97 164,97",
        "M153,104 C 158,101 163,100 167,100",
        "M159,101 C 164,99 169,99 172,100",
      ].map((d) => (
        <path key={d} d={d} stroke="#3a2013" strokeWidth="0.6" fill="none" opacity="0.5" />
      ))}
    </g>
  );
}

/** A rounded arm with three shading passes, so it reads as a tube of light. */
function Arm() {
  return (
    <g>
      <path d={ARM} stroke="#5a3423" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d={ARM} stroke="#8a5738" strokeWidth="11.5" fill="none" strokeLinecap="round" />
      <g transform="translate(-1.7 -1.3)">
        <path d={ARM} stroke="#a97250" strokeWidth="5.6" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(-2.6 -2)" opacity="0.4">
        <path
          d={ARM}
          stroke="#d3a077"
          strokeWidth="2.1"
          fill="none"
          strokeLinecap="round"
          filter="url(#blur1)"
        />
      </g>
      {/* elbow joint */}
      <path
        d="M92.5,191 C 96.5,197 105,196 109.5,189.5"
        stroke="#4a2a18"
        strokeWidth="1.3"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M92.5,188.5 C 96.5,194.5 105,193.5 109.5,187"
        stroke="#e0b088"
        strokeWidth="1.1"
        fill="none"
        opacity="0.25"
        strokeLinecap="round"
      />
      {/* wrist joint */}
      <path
        d="M121,126.5 C 124.5,130.5 132.5,129.5 135.5,124.5"
        stroke="#4a2a18"
        strokeWidth="1.1"
        fill="none"
        opacity="0.35"
        strokeLinecap="round"
      />
    </g>
  );
}

/** The hand resting at her temple. */
function Hand() {
  return (
    <g>
      {/* contact shadow against her head */}
      <ellipse
        cx="132"
        cy="119"
        rx="10"
        ry="16"
        fill="#2f180d"
        opacity="0.3"
        filter="url(#blur6)"
      />
      <g transform="rotate(-10 132 122)">
        {/* palm */}
        <ellipse cx="132" cy="124" rx="7.4" ry="9.2" fill="#96613f" />
        <ellipse
          cx="130.5"
          cy="122"
          rx="4"
          ry="6"
          fill="#ab7452"
          opacity="0.55"
          filter="url(#blur2)"
        />

        {/* four fingers, dark edge under a lit core */}
        {FINGERS.map(([x1, y1, x2, y2]) => {
          const d = `M${x1},${y1} C ${x1 - 0.6},${(y1 + y2) / 2 + 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`;
          return (
            <g key={`${x1}-${y1}`}>
              <path d={d} stroke="#6b4129" strokeWidth="4.4" fill="none" strokeLinecap="round" />
              <path d={d} stroke="#9d6844" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx={x2} cy={y2} r="1.4" fill="#b47c56" opacity="0.5" filter="url(#blur1)" />
            </g>
          );
        })}

        {/* thumb */}
        <path
          d="M126,128 C 122.5,126.5 120.5,123.5 121,120"
          stroke="#6b4129"
          strokeWidth="4.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M126,128 C 122.5,126.5 120.5,123.5 121,120"
          stroke="#9d6844"
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
        />

        <ellipse
          cx="131.5"
          cy="121.5"
          rx="3.2"
          ry="2"
          fill="#e0b088"
          opacity="0.26"
          filter="url(#blur1)"
        />
      </g>
    </g>
  );
}

/** A leg with a knee seam and soft inner shading. */
function Leg() {
  return (
    <g>
      <path d={LEG} fill="url(#limb)" />
      <path
        d="M174,404 C 174,450 173,520 172,590"
        stroke="#3f2214"
        strokeWidth="7"
        opacity="0.22"
        fill="none"
        filter="url(#blur4)"
      />
      <path
        d="M147,430 C 145,490 145,550 146,585"
        stroke="#d3a077"
        strokeWidth="4"
        opacity="0.12"
        fill="none"
        filter="url(#blur4)"
      />
      <ellipse cx="158" cy="497" rx="9" ry="12" fill="#e2b28a" opacity="0.1" filter="url(#blur6)" />
      <path
        d="M145,500 C 150,505 165,505 172,499"
        stroke="#4a2a18"
        strokeWidth="1.2"
        fill="none"
        opacity="0.35"
        strokeLinecap="round"
      />
      <path
        d="M145,497.5 C 150,502.5 165,502.5 172,496.5"
        stroke="#e2b28a"
        strokeWidth="1"
        fill="none"
        opacity="0.2"
        strokeLinecap="round"
      />
      <path d={FOOT} fill="#7f4e34" />
      <path
        d="M151,596 C 156,599 165,599 169,596"
        stroke="#e2b28a"
        strokeWidth="1.4"
        fill="none"
        opacity="0.22"
        strokeLinecap="round"
      />
    </g>
  );
}

/** The ear, with its inner fold and the gold stud. */
function Ear() {
  return (
    <g>
      <ellipse cx="123" cy="140" rx="6.6" ry="10.6" fill="url(#skin)" />
      <ellipse
        cx="124.5"
        cy="140"
        rx="3.6"
        ry="7"
        fill="#4a2a18"
        opacity="0.28"
        filter="url(#blur2)"
      />
      <path
        d="M124,133.5 C 121,138.5 121,145.5 125,148"
        stroke="#3f2214"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
        strokeLinecap="round"
      />
      <ellipse
        cx="239.5"
        cy="152.5"
        rx="5"
        ry="4"
        fill="#3f2214"
        opacity="0.2"
        filter="url(#blur2)"
      />
      <circle cx="239.5" cy="150.5" r="3.6" fill="url(#goldBall)" />
      <ellipse
        cx="238.3"
        cy="149.2"
        rx="1.2"
        ry="0.9"
        fill="#fffbe9"
        opacity="0.9"
        filter="url(#blur1)"
      />
      <path
        d="M237,153.4 C 238,155.2 241.5,155.2 242.4,153.2"
        stroke="#7a5522"
        strokeWidth="0.8"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/**
 * The muse: a rendered glamour doll — deep brown skin with real sheen,
 * gold shimmer lids, fanned lashes, freckles, a beauty mark, glossy petal
 * lips, gold studs and jointed limbs. View box 360 × 660, shared with the
 * garment layer.
 */
export function MuseFigure({ outfit, className, breathing = false }: MuseFigureProps) {
  return (
    <div className={`${breathing ? "breathe " : ""}${className ?? ""}`}>
      <svg
        viewBox="0 0 360 660"
        className="block h-full w-full"
        role="img"
        aria-label="Illustration of the Bald American Princess: a rendered doll with deep brown skin, gold-shadowed eyes, glossy pink lips and a gold stud, styled in the atelier."
      >
        <defs>
          <filter id="blur1" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1" />
          </filter>
          <filter id="blur2" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <filter id="blur4" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="blur6" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="blur10" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="10" />
          </filter>

          <linearGradient id="skin" x1="0.1" y1="0" x2="0.95" y2="1">
            <stop offset="0%" stopColor="#b47c56" />
            <stop offset="34%" stopColor="#8f5c3e" />
            <stop offset="72%" stopColor="#6d4029" />
            <stop offset="100%" stopColor="#4f2b19" />
          </linearGradient>
          <linearGradient id="limb" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor="#7d4d33" />
            <stop offset="42%" stopColor="#96613f" />
            <stop offset="100%" stopColor="#6b4129" />
          </linearGradient>
          <radialGradient id="crown" cx="0.36" cy="0.24" r="0.6">
            <stop offset="0%" stopColor="#ffe8cf" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neckShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#43230f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#43230f" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="goldLid" x1="0.1" y1="1" x2="0.4" y2="0">
            <stop offset="0%" stopColor="#a5641a" />
            <stop offset="34%" stopColor="#d79a35" />
            <stop offset="66%" stopColor="#efc163" />
            <stop offset="100%" stopColor="#b8862f" />
          </linearGradient>
          <radialGradient id="iris" cx="0.42" cy="0.34" r="0.78">
            <stop offset="0%" stopColor="#8d5a30" />
            <stop offset="58%" stopColor="#5a3218" />
            <stop offset="100%" stopColor="#2a1409" />
          </radialGradient>
          <linearGradient id="lipTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9707f" />
            <stop offset="100%" stopColor="#b25c6c" />
          </linearGradient>
          <linearGradient id="lipBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0a3b0" />
            <stop offset="52%" stopColor="#e5899a" />
            <stop offset="100%" stopColor="#cb6f80" />
          </linearGradient>
          <radialGradient id="blushGrad" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#d96f7e" stopOpacity="0.36" />
            <stop offset="62%" stopColor="#d96f7e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#d96f7e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="goldBall" cx="0.34" cy="0.28" r="0.78">
            <stop offset="0%" stopColor="#fff6da" />
            <stop offset="42%" stopColor="#e6c37a" />
            <stop offset="100%" stopColor="#9a7233" />
          </radialGradient>

          {/* shaved scalp */}
          <pattern id="scalpDots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1.6" cy="1.6" r="0.55" fill="#3f2114" fillOpacity="0.45" />
            <circle cx="5.1" cy="4.9" r="0.45" fill="#3f2114" fillOpacity="0.36" />
          </pattern>
          <radialGradient id="scalpFade" cx="0.5" cy="0.42" r="0.52">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <mask id="scalpMask">
            <ellipse cx="180" cy="70" rx="58" ry="30" fill="url(#scalpFade)" />
          </mask>
          <clipPath id="headClip">
            <path d={FACE} />
          </clipPath>
          <clipPath id="eyeClip">
            <path d="M146,127 C 151,113 171,112 177,126 C 170,134 154,134 146,127 Z" />
          </clipPath>
          <clipPath id="skinClip">
            <path d={FACE} />
            <path d="M165,172 L195,172 L197,212 C 190,220 170,220 163,212 Z" />
            <path d="M162,204 L198,204 L200,230 C 214,234 226,246 231,266 C 236,288 228,310 216,330 C 214,344 220,366 222,386 C 223,402 208,412 180,412 C 152,412 137,402 138,386 C 140,366 146,344 144,330 C 132,310 124,288 129,266 C 134,246 146,234 160,230 Z" />
          </clipPath>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="3"
              seed="9"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.7" />
            </feComponentTransfer>
          </filter>

          {/* fabrics — satin sheen, gold, pearl */}
          <linearGradient id="satinPetal" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#fbdadc" />
            <stop offset="28%" stopColor="#f5c1c7" />
            <stop offset="52%" stopColor="#eda6b1" />
            <stop offset="74%" stopColor="#f8ccd1" />
            <stop offset="100%" stopColor="#d98f9f" />
          </linearGradient>
          <linearGradient id="satinRose" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#f0b6bf" />
            <stop offset="45%" stopColor="#dd97a4" />
            <stop offset="100%" stopColor="#c47c8d" />
          </linearGradient>
          <linearGradient id="satinIvory" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#fffdfb" />
            <stop offset="40%" stopColor="#fdf1ee" />
            <stop offset="100%" stopColor="#efd9d4" />
          </linearGradient>
          <linearGradient id="satinNoir" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#3a3534" />
            <stop offset="34%" stopColor="#221f1f" />
            <stop offset="62%" stopColor="#100e0e" />
            <stop offset="100%" stopColor="#2b2626" />
          </linearGradient>
          <linearGradient id="goldSheen" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#f0dbaa" />
            <stop offset="45%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#8f6a33" />
          </linearGradient>
          <radialGradient id="pearl" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f6ece4" />
            <stop offset="100%" stopColor="#d8c4b9" />
          </radialGradient>

          <pattern id="lacePetal" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle
              cx="8"
              cy="8"
              r="3.1"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.62"
              strokeWidth="0.9"
            />
            <circle
              cx="0"
              cy="0"
              r="2.6"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <circle
              cx="16"
              cy="0"
              r="2.6"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <circle
              cx="0"
              cy="16"
              r="2.6"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <circle
              cx="16"
              cy="16"
              r="2.6"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <circle cx="8" cy="8" r="0.9" fill="#ffffff" fillOpacity="0.55" />
          </pattern>
          <pattern id="laceIvory" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle
              cx="8"
              cy="8"
              r="3.1"
              fill="none"
              stroke="#d9b3b0"
              strokeOpacity="0.75"
              strokeWidth="0.9"
            />
            <circle
              cx="0"
              cy="0"
              r="2.6"
              fill="none"
              stroke="#d9b3b0"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
            <circle
              cx="16"
              cy="0"
              r="2.6"
              fill="none"
              stroke="#d9b3b0"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
            <circle
              cx="0"
              cy="16"
              r="2.6"
              fill="none"
              stroke="#d9b3b0"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
            <circle
              cx="16"
              cy="16"
              r="2.6"
              fill="none"
              stroke="#d9b3b0"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
            <circle cx="8" cy="8" r="0.9" fill="#c99f9c" fillOpacity="0.7" />
          </pattern>
        </defs>

        {/* cast shadow on the floor */}
        <ellipse
          cx="180"
          cy="620"
          rx="76"
          ry="12"
          fill="#2a1410"
          opacity="0.16"
          filter="url(#blur6)"
        />

        {/* arms raised, hands framing the head */}
        <Arm />
        <g transform="translate(360,0) scale(-1,1)">
          <Arm />
        </g>

        {/* legs */}
        <Leg />
        <g transform="translate(360,0) scale(-1,1)">
          <Leg />
        </g>

        {/* torso */}
        <path
          d="M162,204 L198,204 L200,230 C 214,234 226,246 231,266 C 236,288 228,310 216,330 C 214,344 220,366 222,386 C 223,402 208,412 180,412 C 152,412 137,402 138,386 C 140,366 146,344 144,330 C 132,310 124,288 129,266 C 134,246 146,234 160,230 Z"
          fill="url(#skin)"
        />
        <g>
          <path
            d="M216,330 C 214,344 220,366 222,386 C 223,402 208,412 180,412 L 180,340 C 194,344 206,336 216,330 Z"
            fill="#3f2214"
            opacity="0.24"
            filter="url(#blur6)"
          />
          <ellipse
            cx="180"
            cy="300"
            rx="30"
            ry="8"
            fill="#3f2214"
            opacity="0.16"
            filter="url(#blur6)"
          />
          <path
            d="M140,252 C 134,290 136,330 142,360"
            stroke="#e2b28a"
            strokeWidth="5"
            fill="none"
            opacity="0.13"
            filter="url(#blur4)"
          />
          <path
            d="M180,238 L180,300"
            stroke="#3f2214"
            strokeWidth="4"
            opacity="0.13"
            fill="none"
            filter="url(#blur4)"
          />
          {/* shoulders */}
          <ellipse
            cx="152"
            cy="236"
            rx="12"
            ry="9"
            fill="#3f2214"
            opacity="0.3"
            filter="url(#blur4)"
          />
          <ellipse
            cx="208"
            cy="236"
            rx="12"
            ry="9"
            fill="#3f2214"
            opacity="0.3"
            filter="url(#blur4)"
          />
          <ellipse
            cx="156"
            cy="232"
            rx="8"
            ry="4"
            fill="#e2b28a"
            opacity="0.18"
            filter="url(#blur2)"
          />
          <ellipse
            cx="204"
            cy="232"
            rx="8"
            ry="4"
            fill="#e2b28a"
            opacity="0.14"
            filter="url(#blur2)"
          />
        </g>
        {/* collarbones */}
        <path
          d="M158,225 C 167,231.5 193,231.5 202,225"
          stroke="#3f2214"
          strokeWidth="2.4"
          fill="none"
          opacity="0.3"
          filter="url(#blur2)"
          strokeLinecap="round"
        />
        <path
          d="M162,221.5 C 170,226 190,226 198,221.5"
          stroke="#f3cba7"
          strokeWidth="2"
          fill="none"
          opacity="0.32"
          filter="url(#blur2)"
          strokeLinecap="round"
        />

        {/* neck */}
        <path d="M165,172 L195,172 L197,212 C 190,220 170,220 163,212 Z" fill="url(#skin)" />
        <path
          d="M165,174 C 173,188 187,188 195,174 L 195,196 C 187,204 173,204 165,196 Z"
          fill="url(#neckShade)"
        />
        <path
          d="M171,176 C 176,186 184,186 189,176"
          stroke="#e2b28a"
          strokeWidth="2"
          fill="none"
          opacity="0.16"
          filter="url(#blur2)"
        />

        {/* ears */}
        <Ear />
        <g transform="translate(360,0) scale(-1,1)">
          <Ear />
        </g>

        {/* head */}
        <path d={FACE} fill="url(#skin)" />
        <g clipPath="url(#headClip)">
          <rect
            x="110"
            y="40"
            width="140"
            height="120"
            fill="url(#scalpDots)"
            mask="url(#scalpMask)"
          />
          {/* temple and jaw form */}
          <ellipse
            cx="124"
            cy="112"
            rx="9"
            ry="26"
            fill="#3f2214"
            opacity="0.2"
            filter="url(#blur10)"
          />
          <ellipse
            cx="236"
            cy="112"
            rx="9"
            ry="26"
            fill="#3f2214"
            opacity="0.2"
            filter="url(#blur10)"
          />
          <path
            d="M136,148 C 146,176 161,189 180,189 C 199,189 214,176 224,148 C 212,170 198,180 180,180 C 162,180 148,170 136,148 Z"
            fill="#3f2214"
            opacity="0.22"
            filter="url(#blur6)"
          />
          {/* forehead volume */}
          <ellipse
            cx="178"
            cy="78"
            rx="30"
            ry="19"
            fill="#ffffff"
            opacity="0.12"
            filter="url(#blur10)"
          />
          <ellipse
            cx="150"
            cy="136"
            rx="13"
            ry="8"
            fill="#e6b78e"
            opacity="0.2"
            filter="url(#blur6)"
          />
          <ellipse
            cx="210"
            cy="136"
            rx="13"
            ry="8"
            fill="#e6b78e"
            opacity="0.17"
            filter="url(#blur6)"
          />
        </g>
        <path d={FACE} fill="url(#crown)" />

        {/* specular sheen on the crown */}
        <ellipse
          cx="166"
          cy="66"
          rx="24"
          ry="12"
          fill="#ffe9d2"
          opacity="0.2"
          filter="url(#blur6)"
        />
        <ellipse
          cx="203"
          cy="62"
          rx="9"
          ry="5"
          fill="#fff3e2"
          opacity="0.16"
          filter="url(#blur4)"
        />

        {/* blush */}
        <ellipse cx="149" cy="145" rx="16" ry="10" fill="url(#blushGrad)" />
        <ellipse cx="211" cy="145" rx="16" ry="10" fill="url(#blushGrad)" />

        {/* brows and eyes */}
        <Brow />
        <g transform="translate(360,0) scale(-1,1)">
          <Brow />
        </g>
        <Eye />
        <g transform="translate(360,0) scale(-1,1)">
          <Eye />
        </g>

        {/* nose */}
        <path
          d="M174,119 C 172,131 171,139 172,144"
          stroke="#3f2214"
          strokeWidth="3.2"
          fill="none"
          opacity="0.2"
          filter="url(#blur2)"
          strokeLinecap="round"
        />
        <path
          d="M181,119 C 182.4,131 182.4,138 181,143"
          stroke="#e2b28a"
          strokeWidth="2.6"
          fill="none"
          opacity="0.35"
          filter="url(#blur2)"
          strokeLinecap="round"
        />
        <path
          d="M173,144 C 176,147.5 184,147.5 187,144"
          stroke="#3f2214"
          strokeWidth="1.4"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="180"
          cy="150"
          rx="6.5"
          ry="2.6"
          fill="#3f2214"
          opacity="0.26"
          filter="url(#blur2)"
        />
        <ellipse
          cx="174.6"
          cy="145.6"
          rx="1.7"
          ry="1.1"
          fill="#2e170c"
          opacity="0.55"
          filter="url(#blur1)"
        />
        <ellipse
          cx="185.4"
          cy="145.6"
          rx="1.7"
          ry="1.1"
          fill="#2e170c"
          opacity="0.55"
          filter="url(#blur1)"
        />
        <ellipse
          cx="181.5"
          cy="142.5"
          rx="2.4"
          ry="1.6"
          fill="#f3cba7"
          opacity="0.3"
          filter="url(#blur1)"
        />

        {/* freckles */}
        <g fill="#3f2114">
          {FRECKLES.map(([cx, cy, r, opacity]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} opacity={opacity} />
          ))}
        </g>
        {/* beauty mark */}
        <circle cx="152" cy="154.5" r="1.9" fill="#2b140a" opacity="0.8" filter="url(#blur1)" />
        <circle cx="152" cy="154.5" r="1.1" fill="#1d0c05" opacity="0.7" />

        {/* philtrum */}
        <path
          d="M176,155 L176,159"
          stroke="#e2b28a"
          strokeWidth="1.6"
          opacity="0.22"
          strokeLinecap="round"
        />
        <path
          d="M184,155 L184,159"
          stroke="#e2b28a"
          strokeWidth="1.6"
          opacity="0.18"
          strokeLinecap="round"
        />

        {/* lips */}
        <ellipse
          cx="180"
          cy="171"
          rx="19"
          ry="12"
          fill="#3f2214"
          opacity="0.14"
          filter="url(#blur6)"
        />
        <path
          d="M163,164 C 168,157 175,156 180,160 C 185,156 192,157 197,164 C 189,167 171,167 163,164 Z"
          fill="url(#lipTop)"
        />
        <path
          d="M163,164 C 169,180 191,180 197,164 C 188,173 172,173 163,164 Z"
          fill="url(#lipBottom)"
        />
        <path
          d="M163,164 C 171,168 189,168 197,164"
          stroke="#964754"
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        <g stroke="#a85a68" strokeWidth="0.6" opacity="0.28" strokeLinecap="round">
          <path d="M170,168.5 C 170,172 170.4,174.5 171,176.5" />
          <path d="M175,169.5 C 175,173 175.2,175.5 175.6,177.4" />
          <path d="M180,170 C 180,173.5 180,176 180,178" />
          <path d="M185,169.5 C 185,173 184.8,175.5 184.4,177.4" />
          <path d="M190,168.5 C 190,172 189.6,174.5 189,176.5" />
        </g>
        <ellipse
          cx="178"
          cy="172"
          rx="6.4"
          ry="2.6"
          fill="#ffffff"
          opacity="0.5"
          filter="url(#blur1)"
        />
        <ellipse
          cx="185"
          cy="174"
          rx="2.4"
          ry="1.1"
          fill="#ffffff"
          opacity="0.6"
          filter="url(#blur1)"
        />
        <path
          d="M168,160.6 C 172,158.2 176,158.2 179,160"
          stroke="#ffffff"
          strokeWidth="0.9"
          fill="none"
          opacity="0.35"
          strokeLinecap="round"
        />
        <path
          d="M164,164 C 171,162.4 189,162.4 196,164"
          stroke="#c9737f"
          strokeWidth="0.7"
          fill="none"
          opacity="0.4"
        />

        {/* chin */}
        <ellipse
          cx="180"
          cy="186"
          rx="9"
          ry="2.6"
          fill="#3f2214"
          opacity="0.1"
          filter="url(#blur2)"
        />
        <ellipse
          cx="180"
          cy="182.5"
          rx="6"
          ry="2.2"
          fill="#ffffff"
          opacity="0.1"
          filter="url(#blur1)"
        />

        {/* hands at the temples */}
        <Hand />
        <g transform="translate(360,0) scale(-1,1)">
          <Hand />
        </g>

        {/* undergarments */}
        <g>
          <path
            d="M150,262 C 162,256 198,256 210,262 L 208,292 C 194,298 166,298 152,292 Z"
            fill="#f8d3d6"
          />
          <path
            d="M150,262 C 162,256 198,256 210,262 L 208,292 C 194,298 166,298 152,292 Z"
            fill="url(#lacePetal)"
            opacity="0.5"
          />
          <path
            d="M151,290 C 165,296 195,296 209,290"
            stroke="#b8777f"
            strokeWidth="2.4"
            fill="none"
            opacity="0.3"
            filter="url(#blur2)"
          />
          <path
            d="M156,266 C 166,262 194,262 204,266"
            stroke="#ffffff"
            strokeWidth="2.6"
            fill="none"
            opacity="0.35"
            filter="url(#blur2)"
          />
          <path
            d="M148,384 C 160,380 200,380 212,384 L 210,410 C 198,416 162,416 150,410 Z"
            fill="#f8d3d6"
          />
          <path
            d="M148,384 C 160,380 200,380 212,384 L 210,410 C 198,416 162,416 150,410 Z"
            fill="url(#lacePetal)"
            opacity="0.4"
          />
          <path
            d="M150,406 C 164,412 196,412 210,406"
            stroke="#b8777f"
            strokeWidth="2.2"
            fill="none"
            opacity="0.25"
            filter="url(#blur2)"
          />
        </g>

        {/* photographic skin grain */}
        <rect
          x="118"
          y="44"
          width="124"
          height="372"
          filter="url(#grain)"
          opacity="0.12"
          clipPath="url(#skinClip)"
          style={{ mixBlendMode: "overlay" }}
        />

        {/* the wardrobe */}
        {outfit.shoes && <Garment key={outfit.shoes} id={outfit.shoes} />}
        {outfit.looks && <Garment key={outfit.looks} id={outfit.looks} />}
        {outfit.layers && <Garment key={outfit.layers} id={outfit.layers} />}
        {outfit.adornments && <Garment key={outfit.adornments} id={outfit.adornments} />}
        {outfit.headwear && <Garment key={outfit.headwear} id={outfit.headwear} />}
      </svg>
    </div>
  );
}
