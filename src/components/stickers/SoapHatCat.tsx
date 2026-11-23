import { Sticker } from "@/components/sticker";

export function SoapHatCat({
  alt = "Wide-squished wet tabby kitten in a bath wearing a tall mound of white soap foam on its head",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={124} height={95} outline={outline} {...rest}>
      <defs>
        <linearGradient id="soapFoamGrad" x1="45%" y1="0%" x2="55%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f7" />
          <stop offset="55%" stopColor="#e6e6eb" />
          <stop offset="100%" stopColor="#cbcdd6" />
        </linearGradient>
        <radialGradient id="soapCatHead" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#b0926d" />
          <stop offset="65%" stopColor="#8c7150" />
          <stop offset="100%" stopColor="#665037" />
        </radialGradient>
        <linearGradient id="soapCatBody" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#635441" />
          <stop offset="60%" stopColor="#4c4031" />
          <stop offset="100%" stopColor="#3a3125" />
        </linearGradient>
        <radialGradient id="soapNoseGrad" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#c47766" />
          <stop offset="75%" stopColor="#9e4e3f" />
          <stop offset="100%" stopColor="#6e3025" />
        </radialGradient>
      </defs>

      {/* Base Silhouette for Clean Sticker Outline */}
      <path
        fill="#8c7150"
        d="M 59 1
           C 52 1, 44 10, 31 17
           C 25 21, 24 27, 27 31
           L 7 27
           L 17 37
           C 11 42, 11 51, 18 57
           C 24 63, 33 66, 41 68
           C 36 76, 36 86, 40 94
           L 89 94
           C 93 86, 92 76, 86 68
           C 95 66, 104 63, 109 57
           C 115 51, 114 42, 108 36
           C 115 33, 117 25, 111 20
           C 103 14, 89 11, 78 8
           C 70 4, 64 1, 59 1
           Z"
      />

      {/* Soaked Tiny Wet Kitten Body */}
      <path
        fill="url(#soapCatBody)"
        d="M 41 68
           C 36 76, 36 86, 40 94
           L 89 94
           C 93 86, 92 76, 86 68
           C 72 72, 55 72, 41 68
           Z"
      />
      {/* Wet Fur Highlights on Chest */}
      <path
        fill="#7d6e58"
        opacity="0.6"
        d="M 46 70 C 44 77, 45 86, 48 93 L 58 93 C 56 85, 56 77, 58 71 Z"
      />

      {/* Wide-Squished Tabby Head */}
      <path
        fill="url(#soapCatHead)"
        d="M 27 31
           L 7 27
           L 17 37
           C 11 42, 11 51, 18 57
           C 26 65, 43 70, 62 70
           C 82 70, 99 65, 108 57
           C 115 51, 114 42, 107 35
           L 101 30
           Z"
      />

      {/* Left Inner Ear Pink */}
      <path fill="#b8887e" d="M 11 29 L 23 32 L 19 36 Z" />

      {/* Forehead & Cheek Dark Tabby Markings */}
      <g fill="#42311f">
        <path d="M 43 32 L 47 39 L 51 32 Z" />
        <path d="M 58 31 L 62 40 L 66 31 Z" />
        <path d="M 73 32 L 77 39 L 81 32 Z" />
        <path d="M 15 41 L 24 43 L 14 46 Z" />
        <path d="M 110 41 L 100 43 L 111 46 Z" />
        <path d="M 16 49 L 25 50 L 17 53 Z" />
        <path d="M 109 49 L 99 50 L 108 53 Z" />
      </g>

      {/* Dangling Wet Fur Strand on Bottom-Right Cheek */}
      <path
        d="M 102 59 C 106 64, 104 69, 96 71"
        fill="none"
        stroke="#362819"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* Pale Cream Muzzle & Lower Chin */}
      <ellipse cx={44} cy={58} rx={15} ry={7.2} fill="#cfc0ab" />
      <ellipse cx={76} cy={58} rx={16} ry={7.2} fill="#cfc0ab" />
      <ellipse cx={60} cy={64} rx={19} ry={5} fill="#ddd1c0" />

      {/* Big Watery Dark Eyes */}
      <g>
        <ellipse cx={33.9} cy={44.5} rx={10.2} ry={7.2} fill="#362515" />
        <ellipse cx={34.5} cy={44.5} rx={7.6} ry={5.8} fill="#120d09" />
        <ellipse cx={31.2} cy={42.2} rx={2.1} ry={1.5} fill="#ffffff" opacity="0.9" />
      </g>
      <g>
        <ellipse cx={80} cy={43.5} rx={10.8} ry={7.4} fill="#362515" />
        <ellipse cx={79.2} cy={43.5} rx={8} ry={6} fill="#120d09" />
        <ellipse cx={75.8} cy={41.2} rx={2.2} ry={1.5} fill="#ffffff" opacity="0.9" />
      </g>

      {/* Nose Bridge & Wide Pinkish-Brown Nose */}
      <path
        fill="#7d5d42"
        d="M 47 42 C 51 40, 61 40, 65 42 L 68 51 L 44 51 Z"
      />
      <path
        fill="url(#soapNoseGrad)"
        d="M 42 51
           C 42 47, 69 47, 69 51
           C 69 56, 61 59, 55.6 59
           C 50 59, 42 56, 42 51
           Z"
      />
      {/* Dark Nostrils */}
      <ellipse cx={48.5} cy={54} rx={2.8} ry={1.5} fill="#2e120d" />
      <ellipse cx={62.5} cy={53.8} rx={2.8} ry={1.5} fill="#2e120d" />

      {/* Sad Downturned Kitten Mouth */}
      <path
        d="M 43 64 C 48 61, 52 59.8, 55.6 59.8 C 59 59.8, 63 61, 68 64"
        fill="none"
        stroke="#2b1c12"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* Tall Peaked White Soap Foam Hat */}
      <path
        fill="url(#soapFoamGrad)"
        d="M 59 1
           C 52 1, 44 10, 31 17
           C 24 21, 24 29, 29 32
           C 46 30, 81 30, 102 33
           C 113 34, 117 26, 111 20
           C 103 14, 89 11, 78 8
           C 70 4, 64 1, 59 1
           Z"
      />
      {/* Soft Soap Foam Fold Shadows */}
      <path
        fill="#c5c7d1"
        opacity="0.7"
        d="M 27 27
           C 44 23, 83 24, 112 28
           C 111 32, 107 33, 102 33
           C 81 30, 46 30, 29 32
           C 26 31, 26 29, 27 27
           Z"
      />
      <path
        fill="#d6d8e0"
        opacity="0.6"
        d="M 56 14 C 66 13, 81 17, 94 21 C 78 21, 63 18, 56 14 Z"
      />

      {/* Fine Wet Whiskers */}
      <g fill="none" stroke="#e8e2d8" strokeWidth={0.9} strokeLinecap="round" opacity="0.75">
        <path d="M 33 56 C 20 55, 10 56, 2 57" />
        <path d="M 34 59 C 21 60, 11 61, 4 63" />
        <path d="M 88 56 C 101 55, 112 56, 121 57" />
        <path d="M 87 59 C 100 60, 110 61, 119 63" />
      </g>
    </Sticker>
  );
}