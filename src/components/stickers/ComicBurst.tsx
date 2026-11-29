import { Sticker } from "@/components/sticker";

/**
 * 3. Comic Action / Surprise Sunburst Rays
 */
export function ComicBurst({
  alt = "Five comic-style yellow sunburst rays with dark brown outlines",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={96} height={104} outline={outline} {...rest}>
      <g
        fill="#f5d316"
        stroke="#3b1e08"
        strokeWidth={3.5}
        strokeLinejoin="miter"
        strokeMiterlimit={4}
      >
        {/* Top-Left Short Wedge */}
        <polygon points="15,9 32,10 26,28 13,31" />
        {/* Top-Right Tall Ray */}
        <polygon points="56,3 76,14 45,44 34,40" />
        {/* Middle Small Ray */}
        <polygon points="51,54 72,46 74,55 53,59" />
        {/* Lower-Right Long Horizontal Ray */}
        <polygon points="55,69 93,67 96,82 55,75" />
        {/* Bottom-Right Small Wedge */}
        <polygon points="53,86 68,89 62,99 51,93" />
      </g>
    </Sticker>
  );
}
