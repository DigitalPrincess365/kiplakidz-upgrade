import { Garment } from "./garments";
import type { Outfit } from "@/lib/wardrobe";

type MuseFigureProps = {
  outfit: Outfit;
  className?: string;
  breathing?: boolean;
};

/**
 * The muse: a bald woman with medium-dark skin, drawn as a fashion illustration.
 * View box 360 × 660 — the garment layer shares the same coordinate space.
 */
export function MuseFigure({ outfit, className, breathing = false }: MuseFigureProps) {
  return (
    <div className={`${breathing ? "breathe " : ""}${className ?? ""}`}>
      <svg
        viewBox="0 0 360 660"
        className="block h-full w-full"
        role="img"
        aria-label="Illustration of a bald woman with medium-dark skin, styled in the atelier."
      >
        <defs>
          <linearGradient id="skin" x1="0.15" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#a9714f" />
            <stop offset="42%" stopColor="#8c5b43" />
            <stop offset="100%" stopColor="#6b4029" />
          </linearGradient>
          <linearGradient id="limb" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7a4a33" />
            <stop offset="45%" stopColor="#8c5b43" />
            <stop offset="100%" stopColor="#6b4029" />
          </linearGradient>
          <radialGradient id="crown" cx="0.4" cy="0.28" r="0.55">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neckShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a3423" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5a3423" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* floor shadow */}
        <ellipse cx="180" cy="622" rx="82" ry="11" fill="#111111" opacity="0.07" />

        {/* legs, arms behind the torso */}
        <path
          d="M140,396 L178,396 L176,470 C 175,510 173,560 171,594 L149,594 C 147,560 145,510 143,470 Z"
          fill="url(#limb)"
        />
        <path
          d="M182,396 L220,396 L217,470 C 215,510 213,560 211,594 L189,594 C 187,560 185,510 183,470 Z"
          fill="url(#limb)"
        />
        <path
          d="M140,238 C 126,252 118,282 116,316 C 114,352 116,384 120,408 C 122,418 134,420 138,412 C 142,388 140,356 142,322 C 144,290 150,262 158,246 Z"
          fill="url(#limb)"
        />
        <path
          d="M220,238 C 234,252 242,282 244,316 C 246,352 244,384 240,408 C 238,418 226,420 222,412 C 218,388 220,356 218,322 C 216,290 210,262 202,246 Z"
          fill="url(#limb)"
        />

        {/* hands and feet */}
        <ellipse cx="129" cy="414" rx="9" ry="12" fill="#7a4a33" />
        <ellipse cx="231" cy="414" rx="9" ry="12" fill="#7a4a33" />
        <ellipse cx="160" cy="602" rx="14" ry="8" fill="#7a4a33" />
        <ellipse cx="200" cy="602" rx="14" ry="8" fill="#7a4a33" />

        {/* torso */}
        <path
          d="M163,206 L197,206 L199,232 C 217,236 229,250 233,272 C 237,300 227,318 213,336 C 215,356 223,374 223,392 C 223,404 210,412 180,412 C 150,412 137,404 137,392 C 137,374 145,356 147,336 C 133,318 123,300 127,272 C 131,250 143,236 161,232 Z"
          fill="url(#skin)"
        />
        {/* torso shading */}
        <path
          d="M213,336 C 215,356 223,374 223,392 C 223,404 210,412 180,412 L 180,340 C 192,342 204,340 213,336 Z"
          fill="#5a3423"
          opacity="0.14"
        />
        <path
          d="M158,240 C 170,246 190,246 202,240"
          stroke="#6b4029"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />

        {/* neck */}
        <path d="M164,180 L196,180 L198,216 C 192,222 168,222 162,216 Z" fill="url(#skin)" />
        <path
          d="M164,182 C 172,194 188,194 196,182 L 196,200 C 188,208 172,208 164,200 Z"
          fill="url(#neckShade)"
        />

        {/* head */}
        <ellipse cx="124" cy="138" rx="5" ry="9" fill="#7a4a33" />
        <ellipse cx="236" cy="138" rx="5" ry="9" fill="#7a4a33" />
        <path
          d="M180,52 C 212,52 236,78 237,112 C 238,134 230,156 214,172 C 204,182 194,188 180,188 C 166,188 156,182 146,172 C 130,156 122,134 123,112 C 124,78 148,52 180,52 Z"
          fill="url(#skin)"
        />
        <path
          d="M180,52 C 212,52 236,78 237,112 C 238,134 230,156 214,172 C 204,182 194,188 180,188 C 166,188 156,182 146,172 C 130,156 122,134 123,112 C 124,78 148,52 180,52 Z"
          fill="url(#crown)"
        />
        {/* cheek and jaw shading */}
        <path
          d="M138,148 C 148,174 162,186 180,186 C 198,186 212,174 222,148 C 210,168 198,176 180,176 C 162,176 150,168 138,148 Z"
          fill="#5a3423"
          opacity="0.16"
        />
        <ellipse cx="154" cy="140" rx="15" ry="9" fill="#c08560" opacity="0.16" />
        <ellipse cx="206" cy="140" rx="15" ry="9" fill="#c08560" opacity="0.12" />

        {/* brows */}
        <path
          d="M150,114 C 158,108 168,108 174,113"
          stroke="#2a1710"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M186,113 C 192,108 202,108 210,114"
          stroke="#2a1710"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />

        {/* eyes */}
        <path d="M150,126 C 156,118 168,118 174,126 C 168,133 156,133 150,126 Z" fill="#fbf7f4" />
        <circle cx="162" cy="125.5" r="4" fill="#241209" />
        <circle cx="160.6" cy="124" r="1.1" fill="#ffffff" opacity="0.9" />
        <path
          d="M150,126 C 156,118 168,118 174,126"
          stroke="#241209"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M186,126 C 192,118 204,118 210,126 C 204,133 192,133 186,126 Z" fill="#fbf7f4" />
        <circle cx="198" cy="125.5" r="4" fill="#241209" />
        <circle cx="196.6" cy="124" r="1.1" fill="#ffffff" opacity="0.9" />
        <path
          d="M186,126 C 192,118 204,118 210,126"
          stroke="#241209"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* nose */}
        <path
          d="M181,128 C 179,140 175,148 171,152 C 176,155 184,155 189,152"
          stroke="#6b4029"
          strokeWidth="1.4"
          fill="none"
          opacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M183,126 L183,146"
          stroke="#c08560"
          strokeWidth="1.2"
          opacity="0.35"
          strokeLinecap="round"
        />

        {/* lips */}
        <path d="M166,164 C 172,159 188,159 194,164 C 188,168 172,168 166,164 Z" fill="#a96662" />
        <path d="M167,166 C 174,175 186,175 193,166 C 186,172 174,172 167,166 Z" fill="#bf7c76" />
        <path d="M167,165 L193,165" stroke="#8c5450" strokeWidth="0.7" opacity="0.7" />

        {/* chin light */}
        <ellipse cx="180" cy="178" rx="10" ry="4" fill="#c08560" opacity="0.18" />

        {/* undergarments */}
        <path
          d="M148,262 C 160,256 200,256 212,262 L 210,294 C 196,300 164,300 150,294 Z"
          fill="#fbf7f4"
        />
        <path
          d="M146,384 C 160,380 200,380 214,384 L 212,412 C 200,418 160,418 148,412 Z"
          fill="#fbf7f4"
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
