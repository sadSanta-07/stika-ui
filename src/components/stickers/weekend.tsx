import { useId } from "react";
import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Weekend({
  alt = "After Hours portrait wearing glowing white sunglasses and a red blazer",
  outline = 3,
  ...rest
}: Props) {
  const glowId = useId();
  const lensGradId = useId();

  return (
    <Sticker alt={alt} width={100} height={108} outline={outline} {...rest}>
      <defs>
        <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={lensGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fffef5" />
          <stop offset="100%" stopColor="#e8e2d5" />
        </linearGradient>
      </defs>

      {/* Red Blazer Shoulders & Torso */}
      <path
        d="M 24 72
           C 17 75, 13 84, 10 105
           L 90 105
           C 86 87, 79 78, 67 74
           L 43 66
           C 35 68, 29 70, 24 72 Z"
        fill="#8f1d0e"
        stroke="#160704"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Blazer Top Rim Highlight & Deep Side Shadows */}
      <path
        d="M 24 72 C 30 69, 36 67, 43 66 L 41 69 C 34 71, 28 73, 23 76 Z"
        fill="#c9361e"
      />
      <path
        d="M 67 74 C 78 78, 86 87, 90 105 L 72 105 C 72 91, 69 81, 65 75 Z"
        fill="#590f06"
      />

      {/* Black Dress Shirt & Necktie */}
      <path
        d="M 41 67 L 64 73 L 54 105 L 22 105 L 33 74 Z"
        fill="#14130c"
      />
      {/* Black Tie & Collar Fold */}
      <path
        d="M 45 77 L 51 79 L 47 84 L 42 82 Z"
        fill="#080805"
      />
      <path
        d="M 42 82 L 47 84 L 41 105 L 34 105 Z"
        fill="#0a0906"
      />
      {/* Blazer Lapels */}
      <path
        d="M 42 67 L 28 76 L 33 81 L 23 105"
        fill="none"
        stroke="#180805"
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <path
        d="M 65 74 L 68 92 L 62 94 L 54 105"
        fill="none"
        stroke="#180805"
        strokeWidth={1.7}
        strokeLinejoin="round"
      />

      {/* Neck */}
      <path
        d="M 42 54 L 43 72 L 56 77 L 65 72 L 66 56 Z"
        fill="#b57435"
      />
      <path
        d="M 42 54 L 58 61 L 54 68 L 43 65 Z"
        fill="#1e0d04"
      />
      <path
        d="M 55 68 L 65 65 L 65 72 L 56 77 Z"
        fill="#d99a4e"
      />

      {/* Curly Olive-Brown Afro Hair */}
      <path
        d="M 50 23
           C 49 18, 54 15, 58 17
           C 60 13, 66 13, 69 16
           C 73 14, 79 16, 80 21
           C 85 21, 88 26, 86 30
           C 91 33, 91 39, 87 42
           C 89 47, 85 52, 80 52
           L 73 56
           L 52 29 Z"
        fill="#735d2b"
        stroke="#241908"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* Hairline & Sideburn Shadow */}
      <path
        d="M 52 24 C 60 20, 71 21, 77 27 C 81 32, 81 40, 77 46 L 72 44 C 75 37, 74 29, 68 25 C 62 22, 56 23, 52 24 Z"
        fill="#3b280e"
      />

      {/* Tilted Head & Golden-Lit Face */}
      <path
        d="M 48 34
           C 45 40, 42 47, 43 53
           C 44 59, 51 63, 59 63
           C 67 63, 75 56, 77 46
           C 79 36, 74 26, 64 25
           C 56 24, 51 28, 48 34 Z"
        fill="#e6b161"
      />

      {/* Ear & Silver Stud Earring */}
      <path
        d="M 74 44 C 79 42, 83 45, 81 51 C 79 56, 74 57, 71 54 Z"
        fill="#8c5322"
        stroke="#241106"
        strokeWidth={1.3}
      />
      <circle cx={74.5} cy={52.5} r={1.3} fill="#ffffff" />

      {/* Full Beard, Chin & Jaw Shadow */}
      <path
        d="M 43 49
           C 44 54, 51 57, 58 56
           C 63 55, 67 51, 69 47
           L 75 45
           C 74 55, 66 63, 57 63
           C 48 63, 42 58, 43 49 Z"
        fill="#1c0d04"
      />
      {/* Warm Chin Highlight */}
      <path
        d="M 46 51 C 50 53, 56 53, 60 51 C 58 55, 50 55, 46 51 Z"
        fill="#c98740"
      />

      {/* Sculpted Nose */}
      <path
        d="M 54 36 L 51 42 C 53 44, 58 44, 60 42 L 58 37 Z"
        fill="#c9853e"
      />
      <path
        d="M 51 42 C 53 44, 58 44, 60 42"
        fill="none"
        stroke="#2a1306"
        strokeWidth={1.5}
        strokeLinecap="round"
      />

      {/* Pencil Mustache & Confident Grin */}
      <path
        d="M 46 47 C 49 44, 58 44, 61 48"
        fill="none"
        stroke="#1b0c03"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <path
        d="M 47 48 C 51 46, 57 46, 60 49 C 56 50, 51 50, 47 48 Z"
        fill="#ffffff"
        stroke="#241106"
        strokeWidth={1.1}
      />

      {/* Sunglasses Temple Arm */}
      <path d="M 74 34 L 80 39 L 78 44" fill="none" stroke="#181410" strokeWidth={2.5} strokeLinecap="round" />

      {/* Iconic Glowing White Sunglasses */}
      <g filter={`url(#${glowId})`}>
        {/* Left Lens */}
        <rect
          x={43}
          y={28}
          width={14}
          height={10.5}
          rx={4}
          transform="rotate(5 50 33)"
          fill={`url(#${lensGradId})`}
          stroke="#d9c6a3"
          strokeWidth={1}
        />
        {/* Right Lens */}
        <rect
          x={59}
          y={29.5}
          width={15.5}
          height={11.5}
          rx={4.5}
          transform="rotate(6 66 35)"
          fill={`url(#${lensGradId})`}
          stroke="#d9c6a3"
          strokeWidth={1}
        />
        {/* Bridge */}
        <path d="M 56.5 31.5 L 60 32" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </Sticker>
  );
}
