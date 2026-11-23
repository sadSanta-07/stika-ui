import { Sticker } from "@/components/sticker";

export function ScruffyWhiteCat({
  alt = "Scruffy white kitten standing upright with huge soulful dark eyes and arms at its sides",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={108} height={108} outline={outline} {...rest}>
      <defs>
        <radialGradient id="scruffyHeadGrad" cx="50%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#ebe6dd" />
          <stop offset="65%" stopColor="#dad3c7" />
          <stop offset="100%" stopColor="#bfb6a7" />
        </radialGradient>
        <linearGradient id="scruffyTorsoGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#d4cdc0" />
          <stop offset="50%" stopColor="#c9c0b2" />
          <stop offset="100%" stopColor="#b5ab9c" />
        </linearGradient>
        <radialGradient id="scruffyEyeGrad" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#3b3634" />
          <stop offset="45%" stopColor="#171414" />
          <stop offset="100%" stopColor="#0a0808" />
        </radialGradient>
      </defs>

      {/* Scruffy Fluffy Silhouette (Airplane Ears, Cheek Tufts & Upright Arms) */}
      <path
        fill="#e5dfd5"
        d="M 54 3
           C 42 3, 32 7, 25 13
           L 6 6
           L 19 25
           C 17 31, 18 39, 21 45
           L 18 47
           L 23 50
           C 26 55, 30 59, 34 61
           C 24 75, 16 92, 11 108
           L 105 108
           C 98 92, 89 75, 78 61
           C 83 58, 87 54, 90 48
           L 94 46
           L 91 42
           C 94 36, 94 29, 92 23
           L 104 7
           L 84 13
           C 77 7, 66 3, 54 3
           Z"
      />

      {/* Fluffy Head Shading */}
      <path
        fill="url(#scruffyHeadGrad)"
        d="M 54 3
           C 42 3, 32 7, 25 13
           L 6 6
           L 19 25
           C 17 33, 19 45, 25 53
           C 32 61, 43 65, 54 65
           C 66 65, 77 61, 84 53
           C 91 45, 93 33, 92 23
           L 104 7
           L 84 13
           C 77 7, 66 3, 54 3
           Z"
      />

      {/* Dark Ear Tips & Soft Inner Ear Shadows */}
      <path fill="#6b6257" d="M 6 6 L 16 10 L 12 15 Z" />
      <path fill="#7a7064" d="M 104 7 L 94 10 L 98 15 Z" />
      <path fill="#c4bbb0" d="M 13 12 L 23 17 L 20 24 Z" />
      <path fill="#c4bbb0" d="M 96 12 L 86 17 L 89 24 Z" />

      {/* Characteristic Vertical Grey-Beige Forehead Smudge */}
      <path
        fill="#c2b9aa"
        opacity="0.85"
        d="M 49 12 C 52 11, 55 11, 57 12 L 56 44 L 48 44 Z"
      />
      <path
        fill="#b5ab9b"
        opacity="0.65"
        d="M 51 16 L 55 16 L 54 41 L 50 41 Z"
      />

      {/* Upright Torso & Hanging Front Arms */}
      <path
        fill="url(#scruffyTorsoGrad)"
        d="M 34 61
           C 42 66, 67 66, 78 61
           C 89 75, 98 92, 105 108
           L 88 108
           C 83 93, 77 78, 72 69
           C 63 72, 46 72, 38 69
           C 33 78, 28 93, 24 108
           L 11 108
           C 16 92, 24 75, 34 61
           Z"
      />
      {/* Lighter Cream Fur Highlights Along Outer Arms */}
      <path
        fill="#ece7de"
        d="M 34 61 L 39 67 C 33 79, 28 93, 24 108 L 11 108 C 16 92, 24 75, 34 61 Z"
      />
      <path
        fill="#ece7de"
        d="M 78 61 L 72 68 C 78 79, 83 93, 88 108 L 105 108 C 98 92, 89 75, 78 61 Z"
      />

      {/* Soft Armpit / Arm Crease Shadows */}
      <path
        d="M 39 68 C 34 80, 29 94, 25 108"
        fill="none"
        stroke="#a89e8f"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d="M 72 68 C 77 80, 82 94, 87 108"
        fill="none"
        stroke="#a89e8f"
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      {/* Under-Eye Shadows & Muzzle Pads */}
      <ellipse cx={37} cy={43} rx={9} ry={5} fill="#bfb5a6" opacity="0.65" />
      <ellipse cx={73} cy={43} rx={9.5} ry={5} fill="#bfb5a6" opacity="0.65" />
      <ellipse cx={47} cy={56} rx={8.5} ry={6.5} fill="#cfc5b6" />
      <ellipse cx={61} cy={56} rx={8.5} ry={6.5} fill="#cfc5b6" />
      <path fill="#b8ad9d" d="M 48 43 L 59 43 L 61 54 L 46 54 Z" />

      {/* Huge Soulful Round Dark Eyes */}
      <g>
        <ellipse cx={36.9} cy={37.6} rx={7.2} ry={7.6} fill="#4d4642" />
        <ellipse cx={36.9} cy={37.6} rx={6.2} ry={6.6} fill="url(#scruffyEyeGrad)" />
        <circle cx={34.5} cy={35.2} r={1.6} fill="#ffffff" opacity="0.88" />
      </g>
      <g>
        <ellipse cx={73.2} cy={37.4} rx={7.6} ry={7.8} fill="#4d4642" />
        <ellipse cx={73.2} cy={37.4} rx={6.6} ry={6.8} fill="url(#scruffyEyeGrad)" />
        <ellipse
          cx={77.2}
          cy={35.8}
          rx={1.4}
          ry={2.2}
          transform="rotate(-15 77.2 35.8)"
          fill="#ffffff"
          opacity="0.9"
        />
      </g>

      {/* Small Triangular Brown Nose & Sad Mouth */}
      <path
        fill="#5c2d27"
        d="M 48 52.5
           C 48 51, 59.5 51, 59.5 52.5
           L 54.4 58.2
           C 53.9 58.8, 53.4 58.8, 52.9 58.2
           Z"
      />
      <path
        d="M 53.7 58.2 L 53.7 61"
        stroke="#4f2924"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <path
        d="M 48.5 62 C 51 60.5, 56.5 60.5, 59 62"
        fill="none"
        stroke="#5c3630"
        strokeWidth={1.7}
        strokeLinecap="round"
      />

      {/* Delicate Sweeping Whiskers */}
      <g fill="none" stroke="#f7f5f0" strokeWidth={1.1} strokeLinecap="round" opacity="0.85">
        <path d="M 40 55 C 25 53, 12 55, 2 59" />
        <path d="M 40 58 C 26 58, 14 62, 4 68" />
        <path d="M 41 61 C 28 63, 18 68, 9 75" />
        <path d="M 67 55 C 82 54, 94 56, 105 60" />
        <path d="M 67 58 C 81 59, 93 63, 103 69" />
        <path d="M 66 61 C 79 64, 90 69, 98 76" />
      </g>
    </Sticker>
  );
}