import { Garment } from "./garments";
import type { Outfit } from "@/lib/wardrobe";

type MuseFigureProps = {
  outfit: Outfit;
  className?: string;
  breathing?: boolean;
};

/**
 * The muse: a glamour doll — bald, deep brown skin, gold shimmer lids,
 * fanned lashes, freckles, a beauty mark and glossy petal lips.
 * View box 360 × 660 — the garment layer shares the same coordinate space.
 */
export function MuseFigure({ outfit, className, breathing = false }: MuseFigureProps) {
  const face =
    "M180,48 C 213,48 237,74 238,108 C 239,132 231,156 216,172 C 205,183 193,190 180,190 C 167,190 155,183 144,172 C 129,156 121,132 122,108 C 123,74 147,48 180,48 Z";

  return (
    <div className={`${breathing ? "breathe " : ""}${className ?? ""}`}>
      <svg
        viewBox="0 0 360 660"
        className="block h-full w-full"
        role="img"
        aria-label="Illustration of the Bald American Princess: a glamour doll with deep brown skin, gold-shadowed eyes, glossy pink lips and a gold stud, styled in the atelier."
      >
        <defs>
          <linearGradient id="skin" x1="0.15" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#b07a51" />
            <stop offset="38%" stopColor="#915f41" />
            <stop offset="100%" stopColor="#6b4129" />
          </linearGradient>
          <linearGradient id="limb" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stopColor="#7f4e34" />
            <stop offset="48%" stopColor="#95613f" />
            <stop offset="100%" stopColor="#6b4129" />
          </linearGradient>
          <radialGradient id="crown" cx="0.38" cy="0.26" r="0.58">
            <stop offset="0%" stopColor="#ffe7cf" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neckShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4e2c1b" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#4e2c1b" stopOpacity="0" />
          </linearGradient>

          {/* the face's own palette */}
          <linearGradient id="goldLid" x1="0" y1="1" x2="0.35" y2="0">
            <stop offset="0%" stopColor="#c98f2f" />
            <stop offset="45%" stopColor="#f2cf7c" />
            <stop offset="100%" stopColor="#d8ac5c" />
          </linearGradient>
          <radialGradient id="iris" cx="0.4" cy="0.35" r="0.75">
            <stop offset="0%" stopColor="#8a5730" />
            <stop offset="62%" stopColor="#55301a" />
            <stop offset="100%" stopColor="#2d170c" />
          </radialGradient>
          <linearGradient id="lipGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2a3ae" />
            <stop offset="55%" stopColor="#e8899a" />
            <stop offset="100%" stopColor="#d9717f" />
          </linearGradient>
          <radialGradient id="blushGrad" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#d96f7e" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#d96f7e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#d96f7e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="goldBall" cx="0.34" cy="0.28" r="0.78">
            <stop offset="0%" stopColor="#fff6da" />
            <stop offset="40%" stopColor="#e6c37a" />
            <stop offset="100%" stopColor="#9a7233" />
          </radialGradient>

          {/* a shaved scalp reads as stipple */}
          <pattern id="scalpDots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1.6" cy="1.6" r="0.62" fill="#3f2114" fillOpacity="0.5" />
            <circle cx="5.1" cy="4.9" r="0.52" fill="#3f2114" fillOpacity="0.42" />
          </pattern>
          <radialGradient id="scalpFade" cx="0.5" cy="0.42" r="0.52">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <mask id="scalpMask">
            <ellipse cx="180" cy="68" rx="58" ry="30" fill="url(#scalpFade)" />
          </mask>
          <clipPath id="headClip">
            <path d={face} />
          </clipPath>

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
        <ellipse cx="180" cy="622" rx="78" ry="10" fill="#111111" opacity="0.07" />

        {/* arms raised, hands framing the head — behind the body */}
        <path
          d="M152,238 C 130,236 110,222 102,206 C 94,190 96,168 108,152 C 116,141 124,131 128,120"
          stroke="url(#limb)"
          strokeWidth="14.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M208,238 C 230,236 250,222 258,206 C 266,190 264,168 252,152 C 244,141 236,131 232,120"
          stroke="url(#limb)"
          strokeWidth="14.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* legs */}
        <path
          d="M142,392 L178,392 L176,468 C 175,508 173,556 171,592 L150,592 C 148,556 146,508 144,468 Z"
          fill="url(#limb)"
        />
        <path
          d="M182,392 L218,392 L216,468 C 214,508 212,556 210,592 L189,592 C 187,556 185,508 184,468 Z"
          fill="url(#limb)"
        />
        <path
          d="M150,592 C 154,594 166,594 171,592 L 168,606 C 160,608 152,606 149,602 Z"
          fill="#7f4e34"
        />
        <path
          d="M189,592 C 194,594 206,594 210,592 L 211,602 C 208,606 200,608 192,606 Z"
          fill="#7f4e34"
        />

        {/* torso */}
        <path
          d="M162,204 L198,204 L200,230 C 214,234 226,246 231,266 C 236,288 228,310 216,330 C 214,344 220,366 222,386 C 223,402 208,412 180,412 C 152,412 137,402 138,386 C 140,366 146,344 144,330 C 132,310 124,288 129,266 C 134,246 146,234 160,230 Z"
          fill="url(#skin)"
        />
        {/* deltoids */}
        <ellipse cx="155" cy="237" rx="11" ry="9" fill="url(#limb)" />
        <ellipse cx="205" cy="237" rx="11" ry="9" fill="url(#limb)" />
        {/* torso shading */}
        <path
          d="M216,330 C 214,344 220,366 222,386 C 223,402 208,412 180,412 L 180,336 C 194,340 206,336 216,330 Z"
          fill="#4e2c1b"
          opacity="0.16"
        />
        <path
          d="M148,248 C 154,290 154,340 152,388"
          stroke="#e6b48f"
          strokeWidth="2.2"
          opacity="0.16"
          fill="none"
          strokeLinecap="round"
        />
        {/* collarbones */}
        <path
          d="M158,226 C 167,232 193,232 202,226"
          stroke="#4e2c1b"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.34"
        />
        <path
          d="M162,222 C 170,226 190,226 198,222"
          stroke="#f3cba7"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* neck */}
        <path d="M165,172 L195,172 L197,212 C 190,220 170,220 163,212 Z" fill="url(#skin)" />
        <path
          d="M165,174 C 173,188 187,188 195,174 L 195,196 C 187,204 173,204 165,196 Z"
          fill="url(#neckShade)"
        />

        {/* ears */}
        <ellipse cx="123" cy="140" rx="6.5" ry="10.5" fill="url(#skin)" />
        <ellipse cx="237" cy="140" rx="6.5" ry="10.5" fill="url(#skin)" />
        <path
          d="M124,134 C 121,139 121,146 125,148"
          stroke="#4e2c1b"
          strokeWidth="1.2"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />
        <path
          d="M236,134 C 239,139 239,146 235,148"
          stroke="#4e2c1b"
          strokeWidth="1.2"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />

        {/* head */}
        <path d={face} fill="url(#skin)" />
        <g clipPath="url(#headClip)">
          <rect x="110" y="40" width="140" height="120" fill="url(#scalpDots)" mask="url(#scalpMask)" />
        </g>
        <path d={face} fill="url(#crown)" />
        {/* crown sheen */}
        <ellipse cx="160" cy="66" rx="22" ry="10" fill="#f6d3b1" opacity="0.16" />
        {/* jaw shading */}
        <path
          d="M136,146 C 146,174 161,188 180,188 C 199,188 214,174 224,146 C 212,168 198,178 180,178 C 162,178 148,168 136,146 Z"
          fill="#4e2c1b"
          opacity="0.16"
        />
        {/* forehead light */}
        <ellipse cx="180" cy="82" rx="26" ry="13" fill="#ffffff" opacity="0.1" />
        {/* cheeks */}
        <ellipse cx="149" cy="146" rx="15" ry="9" fill="url(#blushGrad)" />
        <ellipse cx="211" cy="146" rx="15" ry="9" fill="url(#blushGrad)" />
        <ellipse cx="145" cy="133" rx="10" ry="4" fill="#f6cba6" opacity="0.18" />
        <ellipse cx="215" cy="133" rx="10" ry="4" fill="#f6cba6" opacity="0.15" />

        {/* brows */}
        <path
          d="M145,104 C 152,95 165,94 174,101"
          stroke="#241209"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M186,101 C 195,94 208,95 215,104"
          stroke="#241209"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M148,107 C 155,100 165,99 172,104"
          stroke="#f3cba7"
          strokeWidth="1.2"
          fill="none"
          opacity="0.22"
          strokeLinecap="round"
        />
        <path
          d="M188,104 C 195,99 205,100 212,107"
          stroke="#f3cba7"
          strokeWidth="1.2"
          fill="none"
          opacity="0.2"
          strokeLinecap="round"
        />

        {/* gold shimmer lids + terracotta crease */}
        <path
          d="M146,126 C 149,110 170,105 178,122 C 170,114 154,115 146,126 Z"
          fill="url(#goldLid)"
          opacity="0.85"
        />
        <path
          d="M182,122 C 190,105 211,110 214,126 C 206,115 190,114 182,122 Z"
          fill="url(#goldLid)"
          opacity="0.85"
        />
        <path
          d="M147,116 C 153,105 168,102 176,113"
          stroke="#b06b4a"
          strokeWidth="3.4"
          fill="none"
          opacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M184,113 C 192,102 207,105 213,116"
          stroke="#b06b4a"
          strokeWidth="3.4"
          fill="none"
          opacity="0.3"
          strokeLinecap="round"
        />
        <circle cx="154" cy="118" r="0.9" fill="#fff4d2" opacity="0.8" />
        <circle cx="166" cy="114" r="0.7" fill="#fff4d2" opacity="0.7" />
        <circle cx="195" cy="114" r="0.7" fill="#fff4d2" opacity="0.7" />
        <circle cx="207" cy="118" r="0.9" fill="#fff4d2" opacity="0.8" />

        {/* left eye */}
        <path d="M146,127 C 151,113 171,112 177,126 C 170,134 154,134 146,127 Z" fill="#fffaf7" />
        <circle cx="161.5" cy="125" r="6.2" fill="url(#iris)" />
        <circle cx="161.5" cy="125" r="6.2" fill="none" stroke="#2a1508" strokeWidth="0.9" />
        <circle cx="161.5" cy="125" r="2.9" fill="#160a05" />
        <circle cx="159.4" cy="122.2" r="2.1" fill="#ffffff" opacity="0.95" />
        <circle cx="164" cy="128" r="0.9" fill="#ffffff" opacity="0.6" />
        <path
          d="M145,126 C 151,111 172,110 178,124"
          stroke="#140a06"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M145,126 C 140,123 136,121 133,118"
          stroke="#140a06"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M150,132 C 157,136 167,136 173,131"
          stroke="#140a06"
          strokeWidth="0.9"
          opacity="0.35"
          fill="none"
          strokeLinecap="round"
        />
        {/* fanned lashes, left */}
        <path d="M151,119 L 148,111" stroke="#140a06" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M157,116 L 155,108" stroke="#140a06" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M163,115 L 162,107" stroke="#140a06" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M169,116 L 169,108" stroke="#140a06" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M174,119 L 175,112" stroke="#140a06" strokeWidth="1.5" strokeLinecap="round" />

        {/* right eye */}
        <path d="M214,127 C 209,113 189,112 183,126 C 190,134 206,134 214,127 Z" fill="#fffaf7" />
        <circle cx="198.5" cy="125" r="6.2" fill="url(#iris)" />
        <circle cx="198.5" cy="125" r="6.2" fill="none" stroke="#2a1508" strokeWidth="0.9" />
        <circle cx="198.5" cy="125" r="2.9" fill="#160a05" />
        <circle cx="196.4" cy="122.2" r="2.1" fill="#ffffff" opacity="0.95" />
        <circle cx="201" cy="128" r="0.9" fill="#ffffff" opacity="0.6" />
        <path
          d="M215,126 C 209,111 188,110 182,124"
          stroke="#140a06"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M215,126 C 220,123 224,121 227,118"
          stroke="#140a06"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M187,131 C 193,136 203,136 210,132"
          stroke="#140a06"
          strokeWidth="0.9"
          opacity="0.35"
          fill="none"
          strokeLinecap="round"
        />
        {/* fanned lashes, right */}
        <path d="M209,119 L 212,111" stroke="#140a06" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M203,116 L 205,108" stroke="#140a06" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M197,115 L 198,107" stroke="#140a06" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M191,116 L 191,108" stroke="#140a06" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M186,119 L 185,112" stroke="#140a06" strokeWidth="1.5" strokeLinecap="round" />

        {/* nose */}
        <path
          d="M180,124 L180,140"
          stroke="#f6cba6"
          strokeWidth="2.2"
          opacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M173,143 C 176,147 184,147 187,143"
          stroke="#5a3423"
          strokeWidth="1.3"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />
        <ellipse cx="180" cy="147" rx="5" ry="2.2" fill="#4e2c1b" opacity="0.16" />

        {/* freckles */}
        <g fill="#4a2a18" opacity="0.34">
          <circle cx="168" cy="144" r="0.95" />
          <circle cx="175" cy="141" r="0.85" />
          <circle cx="186" cy="141" r="0.9" />
          <circle cx="192" cy="144" r="1" />
          <circle cx="171" cy="149" r="0.8" />
          <circle cx="190" cy="149" r="0.85" />
          <circle cx="158" cy="146" r="0.85" />
          <circle cx="202" cy="146" r="0.9" />
        </g>
        {/* beauty mark */}
        <circle cx="151" cy="155" r="1.7" fill="#33190f" opacity="0.85" />

        {/* lips */}
        <path
          d="M164,164 C 168,158 174,157 180,161 C 186,157 192,158 196,164 C 189,167 171,167 164,164 Z"
          fill="#d67f8d"
        />
        <path
          d="M164,164 C 170,179 190,179 196,164 C 187,172 173,172 164,164 Z"
          fill="url(#lipGrad)"
        />
        <path
          d="M164,164 C 171,168 189,168 196,164"
          stroke="#a8535e"
          strokeWidth="0.9"
          fill="none"
          opacity="0.8"
        />
        <ellipse cx="180" cy="172" rx="6" ry="2.6" fill="#ffffff" opacity="0.42" />
        <path
          d="M171,168 C 174,165.5 186,165.5 189,168"
          stroke="#ffffff"
          strokeWidth="2"
          fill="none"
          opacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M167,161 C 171,158 174,158 177,160"
          stroke="#ffffff"
          strokeWidth="0.8"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />

        {/* chin */}
        <ellipse cx="180" cy="185" rx="9" ry="2.4" fill="#4e2c1b" opacity="0.09" />
        <ellipse cx="180" cy="182" rx="6" ry="2" fill="#ffffff" opacity="0.09" />

        {/* gold studs */}
        <circle cx="240" cy="152" r="4.4" fill="url(#goldBall)" stroke="#8f6a33" strokeWidth="0.5" />
        <circle cx="238.8" cy="150.4" r="1.3" fill="#fffbe9" opacity="0.85" />
        <circle cx="121" cy="152" r="3.4" fill="url(#goldBall)" stroke="#8f6a33" strokeWidth="0.5" />
        <circle cx="120" cy="150.8" r="1" fill="#fffbe9" opacity="0.8" />

        {/* her hands, resting at the temples */}
        <g transform="rotate(-16 128 116)">
          <ellipse cx="128" cy="116" rx="8.6" ry="12.4" fill="#8b583b" />
          <path
            d="M123,110 C 126,112 130,112 133,110"
            stroke="#6b4129"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
            strokeLinecap="round"
          />
          <path
            d="M122,117 C 126,119 130,119 134,117"
            stroke="#6b4129"
            strokeWidth="1"
            fill="none"
            opacity="0.45"
            strokeLinecap="round"
          />
        </g>
        <g transform="rotate(16 232 116)">
          <ellipse cx="232" cy="116" rx="8.6" ry="12.4" fill="#8b583b" />
          <path
            d="M227,110 C 230,112 234,112 237,110"
            stroke="#6b4129"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
            strokeLinecap="round"
          />
          <path
            d="M226,117 C 230,119 234,119 238,117"
            stroke="#6b4129"
            strokeWidth="1"
            fill="none"
            opacity="0.45"
            strokeLinecap="round"
          />
        </g>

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
