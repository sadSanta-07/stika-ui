import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function FighterCat({
  alt = "Pixel art tabby kitten in a fighting stance with raised paws",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={122} height={164} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Base Fur Fill - Warm Medium Tabby (#5b4a42) */}
        <g fill="#5b4a42">
          <rect x={50} y={2} width={22} height={2} />
          <rect x={44} y={4} width={32} height={2} />
          <rect x={36} y={6} width={44} height={2} />
          <rect x={34} y={8} width={48} height={2} />
          <rect x={26} y={10} width={58} height={2} />
          <rect x={2} y={12} width={12} height={2} />
          <rect x={24} y={12} width={62} height={2} />
          <rect x={2} y={14} width={102} height={2} />
          <rect x={2} y={16} width={104} height={2} />
          <rect x={4} y={18} width={102} height={2} />
          <rect x={6} y={20} width={100} height={2} />
          <rect x={6} y={22} width={100} height={2} />
          <rect x={8} y={24} width={98} height={2} />
          <rect x={10} y={26} width={94} height={2} />
          <rect x={10} y={28} width={94} height={2} />
          <rect x={12} y={30} width={92} height={2} />
          <rect x={12} y={32} width={90} height={2} />
          <rect x={14} y={34} width={88} height={2} />
          <rect x={14} y={36} width={88} height={2} />
          <rect x={16} y={38} width={84} height={2} />
          <rect x={18} y={40} width={82} height={2} />
          <rect x={18} y={42} width={82} height={2} />
          <rect x={18} y={44} width={82} height={2} />
          <rect x={20} y={46} width={78} height={2} />
          <rect x={22} y={48} width={76} height={2} />
          <rect x={24} y={50} width={74} height={2} />
          <rect x={24} y={52} width={74} height={2} />
          <rect x={24} y={54} width={72} height={2} />
          <rect x={24} y={56} width={72} height={2} />
          <rect x={24} y={58} width={72} height={2} />
          <rect x={24} y={60} width={72} height={2} />
          <rect x={24} y={62} width={72} height={2} />
          <rect x={24} y={64} width={72} height={2} />
          <rect x={22} y={66} width={74} height={2} />
          <rect x={18} y={68} width={78} height={2} />
          <rect x={14} y={70} width={84} height={2} />
          <rect x={10} y={72} width={88} height={2} />
          <rect x={8} y={74} width={90} height={2} />
          <rect x={8} y={76} width={90} height={2} />
          <rect x={6} y={78} width={92} height={2} />
          <rect x={6} y={80} width={92} height={2} />
          <rect x={6} y={82} width={92} height={2} />
          <rect x={6} y={84} width={94} height={2} />
          <rect x={6} y={86} width={94} height={2} />
          <rect x={6} y={88} width={94} height={2} />
          <rect x={8} y={90} width={92} height={2} />
          <rect x={10} y={92} width={14} height={2} />
          <rect x={30} y={92} width={72} height={2} />
          <rect x={30} y={94} width={72} height={2} />
          <rect x={30} y={96} width={72} height={2} />
          <rect x={30} y={98} width={72} height={2} />
          <rect x={30} y={100} width={72} height={2} />
          <rect x={30} y={102} width={72} height={2} />
          <rect x={30} y={104} width={72} height={2} />
          <rect x={30} y={106} width={72} height={2} />
          <rect x={30} y={108} width={70} height={2} />
          <rect x={30} y={110} width={70} height={2} />
          <rect x={28} y={112} width={72} height={2} />
          <rect x={28} y={114} width={72} height={2} />
          <rect x={28} y={116} width={72} height={2} />
          <rect x={28} y={118} width={72} height={2} />
          <rect x={28} y={120} width={74} height={2} />
          <rect x={28} y={122} width={74} height={2} />
          <rect x={28} y={124} width={74} height={2} />
          <rect x={28} y={126} width={74} height={2} />
          <rect x={28} y={128} width={76} height={2} />
          <rect x={30} y={130} width={74} height={2} />
          <rect x={30} y={132} width={42} height={2} />
          <rect x={84} y={132} width={20} height={2} />
          <rect x={30} y={134} width={18} height={2} />
          <rect x={86} y={134} width={20} height={2} />
          <rect x={30} y={136} width={16} height={2} />
          <rect x={88} y={136} width={18} height={2} />
          <rect x={28} y={138} width={16} height={2} />
          <rect x={90} y={138} width={18} height={2} />
          <rect x={26} y={140} width={16} height={2} />
          <rect x={92} y={140} width={18} height={2} />
          <rect x={24} y={142} width={16} height={2} />
          <rect x={92} y={142} width={20} height={2} />
          <rect x={22} y={144} width={16} height={2} />
          <rect x={94} y={144} width={20} height={2} />
          <rect x={22} y={146} width={14} height={2} />
          <rect x={96} y={146} width={18} height={2} />
          <rect x={22} y={148} width={12} height={2} />
          <rect x={98} y={148} width={18} height={2} />
          <rect x={22} y={150} width={10} height={2} />
          <rect x={100} y={150} width={18} height={2} />
          <rect x={102} y={152} width={18} height={2} />
          <rect x={102} y={154} width={18} height={2} />
          <rect x={104} y={156} width={16} height={2} />
          <rect x={106} y={158} width={12} height={2} />
          <rect x={110} y={160} width={8} height={2} />
        </g>

        {/* Deep Charcoal-Brown Tabby Stripes, Shadows & Fist Creases (#3b322e) */}
        <g fill="#3b322e">
          {/* Crown & Forehead M-Stripes */}
          <rect x={54} y={4} width={4} height={14} />
          <rect x={64} y={4} width={4} height={16} />
          <rect x={44} y={8} width={4} height={18} />
          <rect x={72} y={8} width={4} height={18} />
          <rect x={36} y={12} width={4} height={22} />
          <rect x={80} y={14} width={4} height={18} />
          <rect x={50} y={18} width={4} height={12} />
          <rect x={60} y={18} width={4} height={14} />
          <rect x={42} y={26} width={4} height={16} />
          <rect x={68} y={26} width={4} height={16} />
          <rect x={32} y={28} width={6} height={4} />
          <rect x={36} y={32} width={4} height={14} />
          <rect x={74} y={32} width={6} height={4} />
          <rect x={72} y={36} width={4} height={14} />
          <rect x={44} y={38} width={4} height={12} />
          <rect x={66} y={40} width={4} height={10} />
          {/* Temple & Cheek Tabby Stripes */}
          <rect x={20} y={40} width={8} height={2} />
          <rect x={86} y={38} width={10} height={2} />
          <rect x={22} y={46} width={10} height={2} />
          <rect x={82} y={44} width={12} height={2} />
          <rect x={24} y={52} width={12} height={2} />
          <rect x={78} y={50} width={14} height={2} />
          {/* Raised Fist Outline & Finger Creases */}
          <rect x={44} y={66} width={18} height={2} />
          <rect x={62} y={68} width={8} height={2} />
          <rect x={68} y={70} width={4} height={2} />
          <rect x={64} y={72} width={8} height={2} />
          <rect x={72} y={74} width={4} height={4} />
          <rect x={66} y={78} width={8} height={2} />
          <rect x={74} y={80} width={2} height={6} />
          <rect x={56} y={82} width={4} height={2} />
          <rect x={64} y={84} width={8} height={2} />
          <rect x={54} y={86} width={6} height={2} />
          <rect x={70} y={86} width={4} height={4} />
          <rect x={62} y={88} width={4} height={4} />
          <rect x={48} y={90} width={14} height={2} />
          {/* Under-Arm & Torso Tabby Markings */}
          <rect x={30} y={92} width={34} height={2} />
          <rect x={30} y={94} width={24} height={2} />
          <rect x={30} y={104} width={8} height={4} />
          <rect x={30} y={108} width={12} height={6} />
          <rect x={30} y={114} width={16} height={8} />
          <rect x={28} y={122} width={14} height={6} />
          <rect x={76} y={116} width={14} height={4} />
          <rect x={80} y={120} width={14} height={6} />
          <rect x={84} y={126} width={12} height={4} />
        </g>

        {/* Warm Taupe Midtone Fur (#7c6c65) */}
        <g fill="#7c6c65">
          {/* Left Ear Interior */}
          <rect x={6} y={14} width={14} height={2} />
          <rect x={8} y={16} width={16} height={4} />
          <rect x={10} y={20} width={16} height={4} />
          <rect x={12} y={24} width={14} height={4} />
          <rect x={14} y={28} width={12} height={4} />
          {/* Right Ear Outer Rim */}
          <rect x={86} y={14} width={18} height={2} />
          <rect x={84} y={16} width={20} height={2} />
          {/* Raised Forearm Top & Midtones */}
          <rect x={20} y={68} width={24} height={2} />
          <rect x={16} y={70} width={30} height={2} />
          <rect x={12} y={72} width={32} height={2} />
          <rect x={10} y={74} width={32} height={2} />
          <rect x={8} y={76} width={32} height={4} />
          <rect x={8} y={80} width={28} height={2} />
          {/* Chest & Inner Leg Midtones */}
          <rect x={46} y={98} width={26} height={6} />
          <rect x={44} y={104} width={32} height={8} />
          <rect x={46} y={112} width={30} height={8} />
          <rect x={42} y={120} width={38} height={8} />
          <rect x={36} y={128} width={48} height={4} />
          <rect x={34} y={132} width={38} height={2} />
          <rect x={32} y={134} width={16} height={4} />
          <rect x={30} y={138} width={14} height={4} />
        </g>

        {/* Soft Grey-Beige Fur (#9e8f88) */}
        <g fill="#9e8f88">
          {/* Left Ear Inner Ridges */}
          <rect x={12} y={18} width={10} height={2} />
          <rect x={14} y={22} width={10} height={2} />
          <rect x={16} y={26} width={8} height={2} />
          {/* Forehead Blaze Halo */}
          <rect x={52} y={24} width={6} height={6} />
          <rect x={50} y={30} width={12} height={4} />
          <rect x={48} y={34} width={16} height={6} />
          {/* Left Forearm Highlight */}
          <rect x={22} y={70} width={20} height={2} />
          <rect x={16} y={72} width={24} height={2} />
          <rect x={14} y={74} width={24} height={2} />
          <rect x={12} y={76} width={24} height={2} />
          {/* Belly Center Light Fur */}
          <rect x={50} y={108} width={22} height={10} />
          <rect x={48} y={118} width={26} height={10} />
          <rect x={44} y={128} width={34} height={4} />
        </g>

        {/* Warm Tan / Peach Fur - Inner Right Ear, Muzzle & Guard Arm (#c29f8a) */}
        <g fill="#c29f8a">
          {/* Right Ear Inner Warmth */}
          <rect x={92} y={16} width={12} height={2} />
          <rect x={88} y={18} width={16} height={4} />
          <rect x={86} y={22} width={18} height={4} />
          <rect x={88} y={26} width={14} height={4} />
          <rect x={90} y={30} width={10} height={4} />
          <rect x={92} y={34} width={8} height={4} />
          {/* Facial Blaze & Muzzle */}
          <rect x={52} y={34} width={8} height={4} />
          <rect x={50} y={38} width={12} height={4} />
          <rect x={48} y={42} width={16} height={4} />
          <rect x={46} y={46} width={20} height={4} />
          <rect x={46} y={50} width={22} height={4} />
          <rect x={44} y={54} width={26} height={2} />
          <rect x={42} y={56} width={22} height={2} />
          <rect x={76} y={56} width={12} height={2} />
          <rect x={42} y={58} width={22} height={2} />
          <rect x={76} y={58} width={12} height={2} />
          <rect x={42} y={60} width={20} height={2} />
          <rect x={76} y={60} width={10} height={2} />
          <rect x={42} y={62} width={24} height={2} />
          <rect x={70} y={62} width={14} height={2} />
          <rect x={42} y={64} width={20} height={2} />
          <rect x={66} y={64} width={16} height={2} />
          {/* Raised Front Fist Base & Shading */}
          <rect x={42} y={68} width={20} height={2} />
          <rect x={40} y={70} width={28} height={2} />
          <rect x={38} y={72} width={26} height={2} />
          <rect x={36} y={74} width={36} height={4} />
          <rect x={36} y={78} width={30} height={2} />
          <rect x={38} y={80} width={36} height={2} />
          <rect x={40} y={82} width={16} height={2} />
          <rect x={60} y={82} width={14} height={2} />
          <rect x={42} y={84} width={22} height={2} />
          <rect x={44} y={86} width={10} height={2} />
          <rect x={60} y={86} width={10} height={2} />
          <rect x={46} y={88} width={16} height={2} />
          <rect x={66} y={88} width={4} height={2} />
          {/* Right Guard Forearm & Paw */}
          <rect x={72} y={80} width={14} height={6} />
          <rect x={74} y={86} width={16} height={6} />
          <rect x={74} y={92} width={18} height={8} />
          <rect x={76} y={100} width={18} height={8} />
          <rect x={80} y={108} width={14} height={6} />
          <rect x={84} y={114} width={10} height={4} />
          {/* Left & Right Paw Toes */}
          <rect x={26} y={142} width={14} height={2} />
          <rect x={24} y={144} width={14} height={4} />
          <rect x={22} y={148} width={12} height={2} />
          <rect x={102} y={150} width={14} height={4} />
          <rect x={104} y={154} width={14} height={4} />
          <rect x={106} y={158} width={12} height={2} />
        </g>

        {/* Cream-Peach Highlights - Blaze, Punching Fist & Guard Paw (#e2bea8) */}
        <g fill="#e2bea8">
          {/* Right Ear Inner Highlight */}
          <rect x={94} y={18} width={8} height={2} />
          <rect x={90} y={20} width={10} height={2} />
          <rect x={92} y={28} width={6} height={4} />
          {/* Central Nose & Snout Blaze */}
          <rect x={52} y={40} width={8} height={4} />
          <rect x={50} y={44} width={12} height={4} />
          <rect x={48} y={48} width={16} height={6} />
          <rect x={46} y={54} width={18} height={2} />
          <rect x={46} y={56} width={16} height={4} />
          <rect x={46} y={60} width={14} height={2} />
          <rect x={48} y={62} width={16} height={2} />
          <rect x={72} y={62} width={10} height={2} />
          <rect x={68} y={64} width={12} height={2} />
          {/* Bright Center of Raised Punching Fist */}
          <rect x={44} y={70} width={18} height={2} />
          <rect x={42} y={72} width={20} height={2} />
          <rect x={40} y={74} width={28} height={2} />
          <rect x={40} y={76} width={30} height={2} />
          <rect x={40} y={78} width={24} height={2} />
          <rect x={42} y={80} width={28} height={2} />
          <rect x={44} y={82} width={12} height={2} />
          <rect x={60} y={82} width={10} height={2} />
          <rect x={46} y={84} width={16} height={2} />
          <rect x={60} y={86} width={8} height={2} />
          {/* Bright Center of Right Guard Paw */}
          <rect x={78} y={88} width={10} height={6} />
          <rect x={78} y={94} width={12} height={8} />
          <rect x={80} y={102} width={12} height={6} />
          <rect x={84} y={108} width={8} height={4} />
          {/* Paw Toe Tips */}
          <rect x={26} y={146} width={8} height={4} />
          <rect x={106} y={154} width={10} height={4} />
        </g>

        {/* Cool Slate-Blue Rim Light - Right Shoulder, Side & Leg (#98a6b5) */}
        <g fill="#98a6b5">
          <rect x={92} y={48} width={6} height={4} />
          <rect x={88} y={52} width={10} height={4} />
          <rect x={86} y={56} width={10} height={8} />
          <rect x={82} y={64} width={14} height={4} />
          <rect x={80} y={68} width={16} height={2} />
          <rect x={78} y={70} width={20} height={4} />
          <rect x={78} y={74} width={20} height={6} />
          <rect x={86} y={80} width={12} height={6} />
          <rect x={90} y={86} width={10} height={6} />
          <rect x={92} y={92} width={10} height={8} />
          <rect x={94} y={100} width={8} height={14} />
          <rect x={94} y={114} width={6} height={6} />
          <rect x={94} y={120} width={8} height={8} />
          <rect x={96} y={128} width={8} height={6} />
          <rect x={94} y={134} width={12} height={6} />
          <rect x={94} y={140} width={16} height={4} />
          <rect x={96} y={144} width={18} height={4} />
          <rect x={98} y={148} width={18} height={2} />
          <rect x={100} y={150} width={18} height={2} />
          <rect x={114} y={152} width={6} height={4} />
        </g>

        {/* Bright Ice-Blue Edge Highlight (#bcc7d4) */}
        <g fill="#bcc7d4">
          <rect x={94} y={54} width={2} height={14} />
          <rect x={94} y={68} width={4} height={12} />
          <rect x={94} y={80} width={4} height={4} />
          <rect x={96} y={84} width={4} height={8} />
          <rect x={98} y={92} width={4} height={16} />
          <rect x={96} y={108} width={4} height={12} />
          <rect x={98} y={120} width={4} height={8} />
          <rect x={100} y={128} width={4} height={6} />
          <rect x={100} y={134} width={6} height={6} />
          <rect x={102} y={140} width={8} height={4} />
          <rect x={104} y={144} width={10} height={4} />
          <rect x={108} y={148} width={8} height={2} />
          <rect x={112} y={150} width={6} height={2} />
        </g>

        {/* Crisp Black Pixel Outline & Pupils (#0b0a0c) */}
        <g fill="#0b0a0c">
          <rect x={50} y={0} width={22} height={2} />
          <rect x={44} y={2} width={6} height={2} />
          <rect x={72} y={2} width={4} height={2} />
          <rect x={36} y={4} width={8} height={2} />
          <rect x={76} y={4} width={4} height={2} />
          <rect x={34} y={6} width={2} height={2} />
          <rect x={80} y={6} width={2} height={2} />
          <rect x={26} y={8} width={8} height={2} />
          <rect x={82} y={8} width={2} height={2} />
          <rect x={2} y={10} width={12} height={2} />
          <rect x={24} y={10} width={2} height={2} />
          <rect x={84} y={10} width={2} height={2} />
          <rect x={0} y={12} width={2} height={2} />
          <rect x={14} y={12} width={10} height={2} />
          <rect x={86} y={12} width={18} height={2} />
          <rect x={0} y={14} width={2} height={2} />
          <rect x={104} y={14} width={2} height={2} />
          <rect x={0} y={16} width={2} height={2} />
          <rect x={106} y={16} width={2} height={2} />
          <rect x={2} y={18} width={2} height={2} />
          <rect x={106} y={18} width={2} height={2} />
          <rect x={4} y={20} width={2} height={2} />
          <rect x={106} y={20} width={2} height={2} />
          <rect x={4} y={22} width={2} height={2} />
          <rect x={106} y={22} width={2} height={2} />
          <rect x={6} y={24} width={2} height={2} />
          <rect x={106} y={24} width={2} height={2} />
          <rect x={8} y={26} width={2} height={2} />
          <rect x={104} y={26} width={2} height={2} />
          <rect x={8} y={28} width={2} height={2} />
          <rect x={104} y={28} width={2} height={2} />
          <rect x={10} y={30} width={2} height={2} />
          <rect x={104} y={30} width={2} height={2} />
          <rect x={10} y={32} width={2} height={2} />
          <rect x={102} y={32} width={2} height={2} />
          <rect x={12} y={34} width={2} height={2} />
          <rect x={102} y={34} width={2} height={2} />
          <rect x={12} y={36} width={2} height={2} />
          <rect x={102} y={36} width={2} height={2} />
          <rect x={14} y={38} width={2} height={2} />
          <rect x={100} y={38} width={2} height={2} />
          <rect x={16} y={40} width={2} height={2} />
          <rect x={100} y={40} width={2} height={2} />
          <rect x={16} y={42} width={2} height={2} />
          <rect x={100} y={42} width={2} height={2} />
          <rect x={16} y={44} width={2} height={2} />
          <rect x={100} y={44} width={2} height={2} />
          <rect x={18} y={46} width={2} height={2} />
          <rect x={98} y={46} width={2} height={2} />
          <rect x={20} y={48} width={2} height={2} />
          <rect x={98} y={48} width={2} height={2} />
          <rect x={22} y={50} width={2} height={2} />
          <rect x={98} y={50} width={2} height={2} />
          <rect x={22} y={52} width={2} height={2} />
          <rect x={98} y={52} width={2} height={2} />
          <rect x={22} y={54} width={2} height={2} />
          <rect x={96} y={54} width={2} height={2} />
          <rect x={22} y={56} width={2} height={2} />
          <rect x={30} y={56} width={2} height={2} />
          <rect x={34} y={56} width={4} height={2} />
          <rect x={96} y={56} width={2} height={2} />
          <rect x={22} y={58} width={2} height={2} />
          <rect x={28} y={58} width={2} height={2} />
          <rect x={32} y={58} width={2} height={2} />
          <rect x={36} y={58} width={4} height={2} />
          <rect x={64} y={58} width={2} height={2} />
          <rect x={68} y={58} width={4} height={2} />
          <rect x={74} y={58} width={2} height={2} />
          <rect x={96} y={58} width={2} height={2} />
          <rect x={22} y={60} width={2} height={2} />
          <rect x={28} y={60} width={2} height={2} />
          <rect x={32} y={60} width={6} height={2} />
          <rect x={40} y={60} width={2} height={2} />
          <rect x={62} y={60} width={2} height={2} />
          <rect x={68} y={60} width={4} height={2} />
          <rect x={74} y={60} width={2} height={2} />
          <rect x={96} y={60} width={2} height={2} />
          <rect x={22} y={62} width={2} height={2} />
          <rect x={30} y={62} width={2} height={2} />
          <rect x={34} y={62} width={4} height={2} />
          <rect x={40} y={62} width={2} height={2} />
          <rect x={66} y={62} width={4} height={2} />
          <rect x={96} y={62} width={2} height={2} />
          <rect x={22} y={64} width={2} height={2} />
          <rect x={32} y={64} width={10} height={2} />
          <rect x={62} y={64} width={4} height={2} />
          <rect x={96} y={64} width={2} height={2} />
          <rect x={18} y={66} width={4} height={2} />
          <rect x={96} y={66} width={2} height={2} />
          <rect x={14} y={68} width={4} height={2} />
          <rect x={96} y={68} width={2} height={2} />
          <rect x={10} y={70} width={4} height={2} />
          <rect x={98} y={70} width={2} height={10} />
          <rect x={8} y={72} width={2} height={2} />
          <rect x={6} y={74} width={2} height={2} />
          <rect x={6} y={76} width={2} height={2} />
          <rect x={4} y={78} width={2} height={2} />
          <rect x={4} y={80} width={2} height={2} />
          <rect x={98} y={80} width={2} height={2} />
          <rect x={4} y={82} width={2} height={2} />
          <rect x={98} y={82} width={2} height={2} />
          <rect x={4} y={84} width={2} height={2} />
          <rect x={100} y={84} width={2} height={2} />
          <rect x={4} y={86} width={2} height={2} />
          <rect x={100} y={86} width={2} height={2} />
          <rect x={4} y={88} width={2} height={2} />
          <rect x={100} y={88} width={2} height={2} />
          <rect x={6} y={90} width={2} height={2} />
          <rect x={100} y={90} width={2} height={2} />
          <rect x={8} y={92} width={2} height={2} />
          <rect x={24} y={92} width={6} height={2} />
          <rect x={102} y={92} width={2} height={2} />
          <rect x={10} y={94} width={14} height={2} />
          <rect x={28} y={94} width={2} height={2} />
          <rect x={102} y={94} width={2} height={2} />
          <rect x={28} y={96} width={2} height={2} />
          <rect x={102} y={96} width={2} height={2} />
          <rect x={28} y={98} width={2} height={2} />
          <rect x={102} y={98} width={2} height={2} />
          <rect x={28} y={100} width={2} height={2} />
          <rect x={102} y={100} width={2} height={2} />
          <rect x={28} y={102} width={2} height={2} />
          <rect x={102} y={102} width={2} height={2} />
          <rect x={28} y={104} width={2} height={2} />
          <rect x={102} y={104} width={2} height={2} />
          <rect x={28} y={106} width={2} height={2} />
          <rect x={102} y={106} width={2} height={2} />
          <rect x={28} y={108} width={2} height={2} />
          <rect x={100} y={108} width={2} height={2} />
          <rect x={28} y={110} width={2} height={2} />
          <rect x={100} y={110} width={2} height={2} />
          <rect x={26} y={112} width={2} height={2} />
          <rect x={100} y={112} width={2} height={2} />
          <rect x={26} y={114} width={2} height={2} />
          <rect x={100} y={114} width={2} height={2} />
          <rect x={20} y={116} width={8} height={2} />
          <rect x={100} y={116} width={2} height={2} />
          <rect x={26} y={118} width={2} height={2} />
          <rect x={100} y={118} width={2} height={2} />
          <rect x={26} y={120} width={2} height={2} />
          <rect x={102} y={120} width={2} height={2} />
          <rect x={26} y={122} width={2} height={2} />
          <rect x={102} y={122} width={2} height={2} />
          <rect x={26} y={124} width={2} height={2} />
          <rect x={102} y={124} width={2} height={2} />
          <rect x={26} y={126} width={2} height={2} />
          <rect x={102} y={126} width={2} height={2} />
          <rect x={26} y={128} width={2} height={2} />
          <rect x={104} y={128} width={2} height={2} />
          <rect x={28} y={130} width={2} height={2} />
          <rect x={104} y={130} width={2} height={2} />
          <rect x={28} y={132} width={2} height={2} />
          <rect x={72} y={132} width={12} height={2} />
          <rect x={104} y={132} width={2} height={2} />
          <rect x={28} y={134} width={2} height={2} />
          <rect x={48} y={134} width={10} height={2} />
          <rect x={68} y={134} width={4} height={2} />
          <rect x={84} y={134} width={2} height={2} />
          <rect x={106} y={134} width={2} height={2} />
          <rect x={28} y={136} width={2} height={2} />
          <rect x={46} y={136} width={2} height={2} />
          <rect x={58} y={136} width={10} height={2} />
          <rect x={86} y={136} width={2} height={2} />
          <rect x={106} y={136} width={2} height={2} />
          <rect x={26} y={138} width={2} height={2} />
          <rect x={44} y={138} width={2} height={2} />
          <rect x={88} y={138} width={2} height={2} />
          <rect x={108} y={138} width={2} height={2} />
          <rect x={24} y={140} width={2} height={2} />
          <rect x={42} y={140} width={2} height={2} />
          <rect x={90} y={140} width={2} height={2} />
          <rect x={110} y={140} width={2} height={2} />
          <rect x={22} y={142} width={2} height={2} />
          <rect x={40} y={142} width={2} height={2} />
          <rect x={90} y={142} width={2} height={2} />
          <rect x={112} y={142} width={2} height={2} />
          <rect x={20} y={144} width={2} height={2} />
          <rect x={38} y={144} width={16} height={2} />
          <rect x={92} y={144} width={2} height={2} />
          <rect x={114} y={144} width={2} height={2} />
          <rect x={20} y={146} width={2} height={2} />
          <rect x={36} y={146} width={2} height={2} />
          <rect x={94} y={146} width={2} height={2} />
          <rect x={114} y={146} width={2} height={2} />
          <rect x={20} y={148} width={2} height={2} />
          <rect x={34} y={148} width={2} height={2} />
          <rect x={96} y={148} width={2} height={2} />
          <rect x={116} y={148} width={2} height={2} />
          <rect x={20} y={150} width={2} height={2} />
          <rect x={32} y={150} width={2} height={2} />
          <rect x={98} y={150} width={2} height={2} />
          <rect x={118} y={150} width={2} height={2} />
          <rect x={22} y={152} width={10} height={2} />
          <rect x={100} y={152} width={2} height={2} />
          <rect x={120} y={152} width={2} height={2} />
          <rect x={100} y={154} width={2} height={2} />
          <rect x={120} y={154} width={2} height={2} />
          <rect x={102} y={156} width={2} height={2} />
          <rect x={120} y={156} width={2} height={2} />
          <rect x={104} y={158} width={2} height={2} />
          <rect x={118} y={158} width={2} height={2} />
          <rect x={100} y={160} width={10} height={2} />
          <rect x={118} y={160} width={2} height={2} />
          <rect x={108} y={162} width={10} height={2} />
        </g>

        {/* Bright Eye Glints & Blaze Core (#f2efe9) */}
        <g fill="#f2efe9">
          <rect x={54} y={48} width={4} height={6} />
          <rect x={34} y={58} width={2} height={2} />
          <rect x={68} y={58} width={2} height={2} />
        </g>
      </g>
    </Sticker>
  );
}