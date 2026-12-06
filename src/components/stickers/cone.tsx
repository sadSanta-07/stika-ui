import { useId, type ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type ConeProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Cone({
  alt = "Distressed red and white traffic cone sticker",
  outline = 0,
  ...rest
}: ConeProps) {
  const uid = useId().replace(/:/g, "");
  const shadowId = `cone_shadow_${uid}`;
  const texId = `cone_tex_${uid}`;

  return (
    <Sticker alt={alt} width={467} height={409} outline={outline} {...rest}>
      <g filter={`url(#${shadowId})`}>
        <path
          d="M156.15 26.6105C158.634 13.9557 169.617 5.17809 181.864 6.0611L281.408 13.2382L281.912 13.2803C292.489 14.272 301.286 22.3262 303.659 33.2626L361.815 300.333C382.3 305.94 415.4 313.8 433.623 318.698C444.8 321.9 452.2 328.8 455.238 340.15C456.8 347.9 456.997 362.5 456.997 368.739C457.106 375.787 454.476 382.577 449.715 387.533C444.953 392.49 438.475 395.184 431.781 394.99L34.6289 383.507C22.1672 383.147 11.9412 373.01 10.8516 359.937C9.6 346.2 9.8 331.4 12.8917 322.381C15.9 314.8 22.8 309.8 34.4 305.5L101.2 282.5L156.15 26.6105Z"
          fill="white"
        />
      </g>
      <g filter={`url(#${texId})`}>
        {/* Cone Body */}
        <path d="M188 46 L278 52 L336 322 L128 318 Z" fill="white" />
        {/* Red Diagonal Stripes */}
        <path d="M188 46 L278 52 L288 96 L178 92 Z" fill="#FF1F1F" />
        <path d="M167 156 L299 138 L312 196 L154 228 Z" fill="#FF1F1F" />
        <path d="M142 268 L324 238 L334 282 L134 304 Z" fill="#FF1F1F" />
        {/* Cone Base */}
        <path d="M44 336 L128 318 L336 322 L434 344 L434 374 L44 374 Z" fill="#FF1F1F" />
      </g>
      <defs>
        <filter
          id={shadowId}
          x={0}
          y={0}
          width={467}
          height={409}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={4} />
          <feGaussianBlur stdDeviation={5} />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.22 0"
          />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
        </filter>
        <filter
          id={texId}
          x={28}
          y={34}
          width={420}
          height={352}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence type="fractalNoise" baseFrequency="0.22 0.22" numOctaves={3} seed={4211} />
          <feDisplacementMap in="SourceGraphic" scale={10} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </Sticker>
  );
}