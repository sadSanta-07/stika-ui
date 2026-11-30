import { Sticker } from "@/components/sticker";

/**
 * 5. Comic "OMG!" Red Starburst Sticker
 */
export function OmgBurst({
  alt = "Hand-drawn yellow OMG text with black outline on a red comic burst",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={112} height={86} outline={outline} {...rest}>
      {/* Red Spiky Explosion Star */}
      <polygon
        fill="#c93228"
        stroke="#0a0a0a"
        strokeWidth={2.6}
        strokeLinejoin="round"
        points="28,12 45,25 56,12 63,25 82,11 84,29 101,34 86,44 103,49 87,54 101,62 83,64 87,81 67,69 54,84 48,66 30,76 31,58 10,51 28,43 18,30 33,29"
      />
      {/* Sketchy Secondary Black Star Accent Lines */}
      <g
        fill="none"
        stroke="#0a0a0a"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="26,14 44,27 55,10" />
        <polyline points="80,10 83,28 102,33" />
        <polyline points="86,65 89,82 68,70 53,85" />
        <polyline points="29,77 30,57 8,51" />
      </g>

      {/* Bold Yellow "O" */}
      <path
        fill="#f2c824"
        stroke="#0a0a0a"
        strokeWidth={2.8}
        strokeLinejoin="round"
        d="M 27 23
           C 17 25, 13 42, 16 56
           C 18 65, 25 68, 32 64
           C 39 59, 41 42, 37 29
           C 35 23, 31 22, 27 23
           Z
           M 27 36
           C 30 36, 31 44, 29 51
           C 27 56, 24 55, 23 49
           C 22 43, 24 36, 27 36
           Z"
      />

      {/* Bold Yellow "M" */}
      <path
        fill="#f2c824"
        stroke="#0a0a0a"
        strokeWidth={2.8}
        strokeLinejoin="round"
        d="M 38 66
           L 41 27
           L 50 28
           L 52 43
           L 57 24
           L 66 25
           L 63 64
           L 55 64
           L 57 44
           L 51 58
           L 47 45
           L 45 67
           Z"
      />

      {/* Bold Yellow "G" */}
      <path
        fill="#f2c824"
        stroke="#0a0a0a"
        strokeWidth={2.8}
        strokeLinejoin="round"
        d="M 86 35
           C 85 24, 75 21, 69 30
           C 63 39, 62 56, 68 63
           C 74 69, 84 65, 86 53
           L 87 43
           L 76 43
           L 75 50
           L 80 50
           C 79 56, 75 58, 72 54
           C 70 49, 71 38, 75 34
           C 78 31, 80 33, 81 36
           Z"
      />

      {/* Bold Yellow "!" Bar & Dot */}
      <polygon
        fill="#f2c824"
        stroke="#0a0a0a"
        strokeWidth={2.8}
        strokeLinejoin="round"
        points="99,18 109,19 95,48 88,47"
      />
      <ellipse
        cx={90}
        cy={59}
        rx={5.5}
        ry={4.5}
        transform="rotate(-22 90 59)"
        fill="#f2c824"
        stroke="#0a0a0a"
        strokeWidth={2.8}
      />
    </Sticker>
  );
}
