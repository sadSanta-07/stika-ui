import { Sticker } from "@/components/sticker";

export function SniffingCat({
  alt = "Wide-angle close-up of an orange and white cat sniffing the camera with a huge pink nose",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={108} height={108} outline={outline} {...rest}>
      <defs>
        <radialGradient id="sniffNoseGrad" cx="46%" cy="34%" r="62%">
          <stop offset="0%" stopColor="#f3cfc0" />
          <stop offset="42%" stopColor="#df8972" />
          <stop offset="82%" stopColor="#b85944" />
          <stop offset="100%" stopColor="#8f3d2c" />
        </radialGradient>
        <radialGradient id="sniffBridgeGrad" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#f7e8dc" />
          <stop offset="65%" stopColor="#ebd3be" />
          <stop offset="100%" stopColor="#dbb797" />
        </radialGradient>
        <radialGradient id="sniffPadLeft" cx="55%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#fbf8f4" />
          <stop offset="70%" stopColor="#ebe3d8" />
          <stop offset="100%" stopColor="#cfc2b2" />
        </radialGradient>
        <radialGradient id="sniffPadRight" cx="45%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#faf6f1" />
          <stop offset="70%" stopColor="#e7ded2" />
          <stop offset="100%" stopColor="#c7b9a7" />
        </radialGradient>
        <linearGradient id="sniffGingerTop" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#f2dec4" />
          <stop offset="50%" stopColor="#e8bf8e" />
          <stop offset="100%" stopColor="#d89e64" />
        </linearGradient>
      </defs>

      {/* Base Fur Silhouette */}
      <path
        fill="#efe6da"
        d="M 55 12
           C 45 12, 34 15, 25 20
           L 13 14
           L 19 28
           C 16 34, 15 41, 17 48
           C 9 56, 7 68, 12 77
           L 0 84
           L 0 108
           L 108 108
           L 96 76
           C 100 66, 98 54, 91 46
           C 94 39, 93 32, 90 27
           L 101 17
           L 85 21
           C 76 15, 65 12, 55 12
           Z"
      />

      {/* Warm Ginger-Cream Forehead & Upper Cheeks */}
      <path
        fill="url(#sniffGingerTop)"
        d="M 55 12
           C 45 12, 34 15, 25 20
           L 13 14
           L 19 28
           C 16 34, 15 42, 18 49
           L 36 44
           C 42 29, 68 29, 73 45
           L 91 47
           C 94 40, 93 32, 90 27
           L 101 17
           L 85 21
           C 76 15, 65 12, 55 12
           Z"
      />

      {/* Inner Ear & Forehead Tabby Shading */}
      <path fill="#d8a888" d="M 15 16 L 23 21 L 19 26 Z" />
      <path fill="#d49e7c" d="M 98 19 L 86 22 L 89 27 Z" />
      <path
        fill="#caa579"
        opacity="0.65"
        d="M 55 13 C 60 15, 66 20, 68 26 C 63 23, 58 19, 54 17 Z"
      />

      {/* Rich Ginger Brow Ridges */}
      <path
        fill="#d18d4c"
        d="M 19 24 C 26 19, 39 19, 44 26 C 39 33, 25 33, 19 29 Z"
      />
      <path
        fill="#cc8849"
        d="M 91 26 C 84 21, 71 21, 66 28 C 71 35, 85 35, 91 31 Z"
      />

      {/* Squinted Dark Eyes Peering Over Snout */}
      <g transform="rotate(-7 31.8 25.8)">
        <ellipse cx={31.8} cy={25.8} rx={9.2} ry={5.4} fill="#5e2512" />
        <ellipse cx={32.2} cy={25.8} rx={7.5} ry={4.4} fill="#140905" />
        <ellipse cx={27.2} cy={25.2} rx={1.6} ry={2.2} fill="#ffffff" opacity="0.92" />
      </g>
      <g transform="rotate(7 78 28.3)">
        <ellipse cx={78} cy={28.3} rx={8.8} ry={5.1} fill="#572210" />
        <ellipse cx={77.5} cy={28.3} rx={7.1} ry={4.1} fill="#140905" />
        <circle cx={74.2} cy={27.3} r={1.3} fill="#ffffff" opacity="0.85" />
      </g>

      {/* Neck, Chin & Chest Fur Shading */}
      <path
        fill="#ded4c5"
        d="M 10 74 L 96 75 L 108 108 L 4 108 Z"
      />
      <path
        fill="#c2b4a1"
        d="M 24 76 C 36 86, 68 88, 84 78 L 94 108 L 16 108 Z"
      />

      {/* Dark Mouth & Under-Lip Shadow */}
      <path
        fill="#47362b"
        d="M 29 74 C 39 81, 66 83, 77 77 C 66 71, 41 70, 29 74 Z"
      />

      {/* Huge Puffy Wide-Angle White Whisker Pads */}
      <path
        fill="url(#sniffPadLeft)"
        d="M 17 46
           C 8 54, 8 71, 21 77
           C 34 82, 49 78, 54 70
           L 54 52
           Z"
      />
      <path
        fill="url(#sniffPadRight)"
        d="M 92 46
           C 101 55, 100 73, 87 80
           C 74 86, 57 81, 53 71
           L 54 52
           Z"
      />

      {/* Center Philtrum Split */}
      <path
        d="M 54 55 L 53.5 72"
        stroke="#baa795"
        strokeWidth={2.4}
        strokeLinecap="round"
      />

      {/* Owner's Hand Holding Cat at Bottom-Left */}
      <path
        fill="#d9a57e"
        d="M 0 84 C 7 77, 15 76, 17 82 C 19 89, 14 100, 8 108 L 0 108 Z"
      />
      <path
        d="M 9 82 C 12 88, 10 97, 5 106"
        fill="none"
        stroke="#b57e58"
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Massive Wide-Angle Nose Bridge & Pink Nose */}
      <path
        fill="url(#sniffBridgeGrad)"
        d="M 41 22 C 47 18, 62 19, 68 24 L 74 41 L 35 39 Z"
      />
      <g transform="rotate(6 54.5 45)">
        <path
          fill="url(#sniffNoseGrad)"
          d="M 34 40
             C 34 31, 75 31, 75 40
             C 75 49, 64 58, 54.5 58
             C 45 58, 34 49, 34 40
             Z"
        />
        {/* Soft Nose Bridge Highlight */}
        <ellipse cx={54} cy={36.5} rx={12} ry={3.8} fill="#f5b8a8" opacity="0.7" />
        {/* Large Blurred Nostrils */}
        <ellipse
          cx={43.5}
          cy={45.5}
          rx={4.4}
          ry={2.8}
          transform="rotate(20 43.5 45.5)"
          fill="#3b120c"
        />
        <ellipse
          cx={66}
          cy={46.5}
          rx={4.4}
          ry={2.8}
          transform="rotate(-20 66 46.5)"
          fill="#3b120c"
        />
      </g>

      {/* Long Wide-Angle Whiskers */}
      <g fill="none" stroke="#ffffff" strokeWidth={1.2} strokeLinecap="round" opacity="0.9">
        {/* Eyebrow Whiskers */}
        <path d="M 40 19 C 37 11, 33 5, 28 1" />
        <path d="M 44 18 C 43 10, 42 5, 41 0" />
        <path d="M 67 19 C 70 11, 74 5, 79 1" />
        <path d="M 71 20 C 75 13, 80 7, 86 3" />
        {/* Cheek Whiskers */}
        <path d="M 24 55 C 14 52, 6 51, 0 52" />
        <path d="M 23 61 C 13 60, 5 61, 0 63" />
        <path d="M 24 67 C 14 68, 6 70, 0 73" />
        <path d="M 84 56 C 94 54, 101 54, 108 55" />
        <path d="M 85 62 C 95 61, 102 62, 108 64" />
        <path d="M 84 68 C 94 69, 101 71, 108 74" />
      </g>
    </Sticker>
  );
}