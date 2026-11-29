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
        aria-label="Illustration of the Bald American Princess, a bald woman with medium-dark skin, styled in the atelier."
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

          {/* lace — a floral net, drawn once and reused by the wardrobe */}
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
        {/* collarbones */}
        <path
          d="M160,224 C 168,229 192,229 200,224"
          stroke="#5a3423"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          d="M165,221 C 172,225 188,225 195,221"
          stroke="#e5b291"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.28"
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

        {/* blush and light */}
        <ellipse cx="151" cy="146" rx="13" ry="7" fill="#c9757e" opacity="0.24" />
        <ellipse cx="209" cy="146" rx="13" ry="7" fill="#c9757e" opacity="0.24" />
        <ellipse cx="157" cy="136" rx="9" ry="4" fill="#e9b79a" opacity="0.28" />
        <ellipse cx="203" cy="136" rx="9" ry="4" fill="#e9b79a" opacity="0.22" />

        {/* pearl studs */}
        <circle cx="125" cy="148" r="3.3" fill="url(#pearl)" stroke="#e0cfc6" strokeWidth="0.5" />
        <circle cx="235" cy="148" r="3.3" fill="url(#pearl)" stroke="#e0cfc6" strokeWidth="0.5" />

        {/* brows */}
        <path
          d="M149,113 C 156,107 167,107 174,112"
          stroke="#2a1710"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M186,112 C 193,107 204,107 211,113"
          stroke="#2a1710"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />

        {/* eyeshadow */}
        <path
          d="M149,124 C 156,112 169,112 175,124 C 168,119 156,119 149,124 Z"
          fill="#b06b76"
          opacity="0.26"
        />
        <path
          d="M185,124 C 191,112 204,112 211,124 C 204,119 191,119 185,124 Z"
          fill="#b06b76"
          opacity="0.26"
        />

        {/* eyes */}
        <path d="M150,126 C 156,117 169,117 174,126 C 168,133 156,133 150,126 Z" fill="#fbf7f4" />
        <circle cx="162" cy="125.5" r="4.1" fill="#3a1e12" />
        <circle cx="162" cy="125.5" r="4.1" fill="none" stroke="#1d0d06" strokeWidth="1.1" />
        <circle cx="160.7" cy="124" r="1.2" fill="#ffffff" opacity="0.95" />
        <circle cx="163.6" cy="127.4" r="0.7" fill="#ffffff" opacity="0.6" />
        <path
          d="M149,125 C 155,116 169,116 175,124"
          stroke="#1f0f08"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M149,125 C 146,121 143,118 141,115"
          stroke="#1f0f08"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M152,131 C 158,135 167,135 172,131"
          stroke="#1f0f08"
          strokeWidth="0.9"
          opacity="0.4"
          fill="none"
          strokeLinecap="round"
        />

        <path d="M186,126 C 192,117 205,117 210,126 C 204,133 192,133 186,126 Z" fill="#fbf7f4" />
        <circle cx="198" cy="125.5" r="4.1" fill="#3a1e12" />
        <circle cx="198" cy="125.5" r="4.1" fill="none" stroke="#1d0d06" strokeWidth="1.1" />
        <circle cx="196.7" cy="124" r="1.2" fill="#ffffff" opacity="0.95" />
        <circle cx="199.6" cy="127.4" r="0.7" fill="#ffffff" opacity="0.6" />
        <path
          d="M185,125 C 191,116 205,116 211,124"
          stroke="#1f0f08"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M211,125 C 214,121 217,118 219,115"
          stroke="#1f0f08"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M188,131 C 193,135 202,135 208,131"
          stroke="#1f0f08"
          strokeWidth="0.9"
          opacity="0.4"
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
          stroke="#e9b79a"
          strokeWidth="1.4"
          opacity="0.32"
          strokeLinecap="round"
        />

        {/* lips */}
        <path
          d="M165,163 C 170,158 176,158 180,161 C 184,158 190,158 195,163 C 188,168 172,168 165,163 Z"
          fill="#b2666b"
        />
        <path d="M166,165 C 172,178 188,178 194,165 C 186,171 174,171 166,165 Z" fill="#c9797f" />
        <path d="M167,165 L193,165" stroke="#8c4f52" strokeWidth="0.7" opacity="0.75" />
        <ellipse cx="180" cy="171" rx="5.5" ry="1.8" fill="#ffffff" opacity="0.35" />

        {/* chin light */}
        <ellipse cx="180" cy="178" rx="10" ry="4" fill="#c08560" opacity="0.18" />

        {/* undergarments */}
        <path
          d="M150,262 C 162,256 198,256 210,262 L 208,292 C 194,298 166,298 152,292 Z"
          fill="#f8d3d6"
        />
        <path
          d="M150,262 C 162,256 198,256 210,262 L 208,292 C 194,298 166,298 152,292 Z"
          fill="url(#lacePetal)"
          opacity="0.55"
        />
        <path
          d="M148,384 C 160,380 200,380 212,384 L 210,410 C 198,416 162,416 150,410 Z"
          fill="#f8d3d6"
        />
        <path
          d="M148,384 C 160,380 200,380 212,384 L 210,410 C 198,416 162,416 150,410 Z"
          fill="url(#lacePetal)"
          opacity="0.45"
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
