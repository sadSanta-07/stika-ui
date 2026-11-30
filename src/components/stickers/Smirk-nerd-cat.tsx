import { Sticker } from "@/components/sticker";

/**
 * 7. Smirking Nerd Cat
 */
export function SmirkNerdCat({
  alt = "Chunky-line cat wearing square glasses with a confident smirk",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={104} height={104} outline={outline} {...rest}>
      {/* Solid White Base Silhouette */}
      <path
        fill="#ffffff"
        d="M 33 10
           C 27 10, 21 20, 19 29
           L 13 33
           L 15 58
           L 20 59
           C 19 63, 22 67, 25 69
           C 20 71, 20 77, 26 78
           L 28 92
           C 29 96, 35 96, 36 91
           L 68 89
           C 69 94, 76 93, 76 89
           L 77 77
           C 84 75, 84 69, 78 68
           C 81 65, 84 62, 85 58
           L 91 56
           L 90 31
           L 84 28
           C 82 18, 77 8, 72 8
           C 67 8, 60 15, 55 21
           L 47 21
           C 43 15, 38 10, 33 10
           Z"
      />

      {/* Grey Forehead Stripes & Belly Cross */}
      <g stroke="#b8b8b8" strokeWidth={3.4} strokeLinecap="round">
        <line x1={46} y1={22} x2={46} y2={28} />
        <line x1={51} y1={22} x2={51} y2={28} />
        <line x1={56} y1={22} x2={56} y2={28} />
        <line x1={48} y1={79} x2={55} y2={84} />
        <line x1={55} y1={79} x2={48} y2={84} />
      </g>

      {/* Chunky Black Cat Outline, Glasses & Smirk */}
      <g
        fill="none"
        stroke="#0f0f0f"
        strokeWidth={4.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Pointed Cat Ears */}
        <path d="M 19 28 C 21 19, 27 10, 33 10 C 38 10, 43 16, 47 21" />
        <path d="M 55 21 C 60 15, 67 8, 72 8 C 77 8, 82 17, 84 27" />

        {/* Thick Angled Eyebrows */}
        <line x1={14} y1={32} x2={45} y2={30} strokeWidth={4.8} />
        <line x1={55} y1={30} x2={88} y2={27} strokeWidth={4.8} />
        <line x1={12} y1={29} x2={15} y2={27} strokeWidth={3} />
        <line x1={87} y1={24} x2={90} y2={26} strokeWidth={3} />

        {/* Side Whiskers */}
        <line x1={6} y1={42} x2={10} y2={44} />
        <line x1={7} y1={52} x2={11} y2={49} />
        <line x1={94} y1={41} x2={98} y2={39} />
        <line x1={95} y1={48} x2={99} y2={49} />

        {/* Square Glasses Frames & Bridge */}
        <rect x={14} y={35} width={31} height={22} rx={1.5} />
        <rect x={57} y={33} width={32} height={23} rx={1.5} />
        <line x1={45} y1={45} x2={57} y2={45} />

        {/* Left Eye Lid & Lower Curve */}
        <path d="M 20 46 C 21 41, 35 41, 37 45" strokeWidth={3.4} />
        <path d="M 21 49 C 25 52, 34 52, 38 48" strokeWidth={3.4} />
        <line x1={29} y1={39} x2={36} y2={38} strokeWidth={2.8} />
        <line x1={40} y1={42} x2={40} y2={45} strokeWidth={2.8} />

        {/* Right Eye Lid & Lower Curve */}
        <path d="M 63 44 C 65 40, 79 40, 81 44" strokeWidth={3.4} />
        <path d="M 65 49 C 70 51, 78 50, 81 46" strokeWidth={3.4} />
        <line x1={67} y1={37} x2={74} y2={37} strokeWidth={2.8} />
        <line x1={60} y1={41} x2={60} y2={44} strokeWidth={2.8} />

        {/* Confident Smirk */}
        <path d="M 38 68 C 48 68, 59 66, 66 62" strokeWidth={3.8} />
        <line x1={37} y1={66} x2={38} y2={71} strokeWidth={3.2} />
        <line x1={70} y1={66} x2={73} y2={62} strokeWidth={3} />

        {/* Cheeks, Little Paws & Stubby Feet */}
        <path d="M 19 61 C 20 65, 23 68, 26 70 C 20 71, 20 77, 26 78 L 28 91 C 29 95, 35 95, 36 90 L 68 88 C 69 93, 75 92, 76 88 L 77 77 C 83 75, 83 69, 77 68 C 80 65, 83 62, 84 59" />
      </g>

      {/* Eye Pupils & Glints */}
      <circle cx={29} cy={46} r={5.2} fill="#0f0f0f" />
      <circle cx={31.5} cy={44} r={1.4} fill="#ffffff" />
      <circle cx={72} cy={45} r={5.2} fill="#0f0f0f" />
      <circle cx={74.5} cy={43} r={1.4} fill="#ffffff" />
    </Sticker>
  );
}
