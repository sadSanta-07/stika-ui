import { Sticker } from "@/components/sticker";

/**
 * 6. Nerd Cat Raising "Um Actually" Finger
 */
export function NerdCatFinger({
  alt = "Cute chunky-line cat wearing square glasses with buck teeth and raising a yellow pointing finger",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={108} height={88} outline={outline} {...rest}>
      {/* Solid White Base Silhouette for Clean Sticker Outline */}
      <path
        fill="#ffffff"
        d="M 38 9
           C 32 9, 27 17, 25 25
           L 17 28
           L 18 48
           L 26 48
           L 26 51
           C 17 51, 10 55, 10 62
           C 10 67, 13 70, 16 72
           C 19 76, 25 78, 31 76
           L 32 82
           C 32 85, 37 85, 38 81
           L 73 80
           C 74 84, 79 84, 79 80
           L 80 69
           C 86 68, 88 62, 83 59
           L 87 53
           L 91 48
           L 91 29
           L 86 26
           C 84 18, 79 10, 73 10
           C 68 10, 63 15, 59 19
           L 49 19
           C 45 14, 41 9, 38 9
           Z"
      />

      {/* Grey Forehead Stripes & Belly Cross */}
      <g stroke="#b8b8b8" strokeWidth={3.2} strokeLinecap="round">
        <line x1={48} y1={21} x2={48} y2={28} />
        <line x1={54} y1={21} x2={54} y2={28} />
        <line x1={60} y1={21} x2={60} y2={28} />
        <line x1={48} y1={71} x2={54} y2={75} />
        <line x1={54} y1={71} x2={48} y2={75} />
      </g>

      {/* Chunky Black Cat Outline, Glasses & Teeth */}
      <g
        fill="none"
        stroke="#0f0f0f"
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Ears & Top Head */}
        <path d="M 25 25 C 27 16, 32 9, 38 9 C 42 9, 46 14, 49 18 L 59 18 C 63 14, 68 10, 73 10 C 79 10, 84 17, 86 25" />

        {/* Left & Right Whiskers */}
        <line x1={9} y1={33} x2={15} y2={35} />
        <line x1={7} y1={42} x2={14} y2={41} />
        <line x1={95} y1={36} x2={101} y2={33} />
        <line x1={96} y1={42} x2={103} y2={43} />

        {/* Square Glasses Frames & Bridge */}
        <rect x={18} y={29} width={26} height={19} rx={1.5} />
        <rect x={63} y={29} width={27} height={19} rx={1.5} />
        <line x1={44} y1={38} x2={63} y2={38} />

        {/* Buck Teeth */}
        <line x1={46} y1={50} x2={61} y2={50} />
        <path d="M 48 50 L 48 57 L 54 57 L 54 50" />
        <path d="M 54 57 L 59 57 L 59 50" />

        {/* Torso, Little Paw & Stubby Feet */}
        <path d="M 32 56 L 41 58" />
        <path d="M 32 69 L 32 81 C 32 84, 37 84, 38 80 L 72 79 C 73 83, 78 83, 79 79 L 79 68 C 85 67, 87 62, 81 60 L 76 59 L 87 52" />
      </g>

      {/* Dot Eyes Inside Glasses */}
      <circle cx={27} cy={43} r={2.3} fill="#0f0f0f" />
      <circle cx={79} cy={43} r={2.3} fill="#0f0f0f" />

      {/* Yellow "Um Actually" Pointing Hand */}
      <g
        fill="#ffde17"
        stroke="#d49a12"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Palm & Curled Fingers */}
        <path
          d="M 11 61
             C 11 55, 16 53, 21 53
             L 28 53
             C 32 53, 34 57, 34 62
             C 34 69, 29 74, 23 74
             C 17 74, 11 68, 11 61
             Z"
        />
        {/* Raised Index Finger */}
        <path
          d="M 23 59
             L 23 51
             C 23 48, 29 48, 29 51
             L 29 59
             Z"
        />
        <line x1={16} y1={56} x2={16} y2={62} />
        <line x1={20} y1={55} x2={20} y2={62} />
      </g>
    </Sticker>
  );
}
