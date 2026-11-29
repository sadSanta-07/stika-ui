import { useId } from "react";
import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function CartoonEarth({
  alt = "Cartoon Earth globe showing the Americas, clouds, and blue oceans",
  outline = 3,
  ...rest
}: Props) {
  const clipId = useId();

  return (
    <Sticker alt={alt} width={100} height={100} outline={outline} {...rest}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={50} cy={50} r={45} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Ocean Base */}
        <circle cx={50} cy={50} r={45} fill="#0a8ecc" />

        {/* Deep Ocean Crescent Shadow */}
        <path
          d="M 15 18 C 3 34, 3 66, 18 82 C 34 96, 66 96, 82 82 C 62 90, 35 88, 22 72 C 11 58, 12 35, 22 18 Z"
          fill="#066ca3"
        />

        {/* Bright Atmosphere Rim Highlight */}
        <path
          d="M 18 26 C 10 38, 9 56, 16 70 C 12 56, 13 40, 22 28 Z"
          fill="#49b9ea"
        />

        {/* Greenland White Ice Cap */}
        <path
          d="M 54 9 C 61 9, 68 12, 70 17 C 66 19, 61 17, 57 14 C 54 12, 52 10, 54 9 Z"
          fill="#f7f9fa"
          stroke="#101820"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />

        {/* North America */}
        <path
          d="M 27 14
             C 37 10, 49 11, 56 16
             C 55 19, 51 20, 53 23
             C 57 24, 60 22, 61 25
             C 57 29, 51 31, 47 36
             C 44 40, 39 42, 40 46
             C 41 49, 45 50, 46 53
             C 42 54, 37 51, 34 47
             C 30 43, 25 40, 22 34
             C 19 28, 21 18, 27 14 Z"
          fill="#66ac0d"
          stroke="#101820"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        {/* North America Golden Sunlit Plains */}
        <path
          d="M 25 22 C 31 20, 34 25, 33 32 C 31 36, 26 36, 23 31 C 21 27, 22 23, 25 22 Z"
          fill="#dac208"
        />

        {/* Caribbean Islands */}
        <ellipse cx={48} cy={47} rx={3.2} ry={1.3} fill="#66ac0d" stroke="#101820" strokeWidth={1.4} />
        <ellipse cx={54} cy={49} rx={2} ry={1} fill="#66ac0d" stroke="#101820" strokeWidth={1.3} />

        {/* South America */}
        <path
          d="M 46 54
             C 53 52, 62 56, 68 62
             C 73 66, 72 71, 65 75
             C 58 79, 53 85, 51 92
             C 47 93, 45 89, 46 83
             C 47 76, 42 70, 40 64
             C 39 59, 42 55, 46 54 Z"
          fill="#66ac0d"
          stroke="#101820"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        {/* South America Yellow Highlights */}
        <path
          d="M 43 60 C 46 63, 48 69, 47 75 C 44 71, 41 66, 43 60 Z"
          fill="#dac208"
        />
        <path
          d="M 61 60 C 66 63, 70 67, 66 71 C 62 73, 59 69, 61 60 Z"
          fill="#dac208"
        />

        {/* Western Africa / Europe Edge */}
        <path
          d="M 80 18 C 86 21, 90 27, 89 32 C 85 31, 82 27, 80 18 Z"
          fill="#66ac0d"
          stroke="#101820"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M 93 38 C 96 47, 95 60, 89 68 C 84 64, 83 54, 87 45 C 89 41, 91 39, 93 38 Z"
          fill="#dac208"
          stroke="#101820"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M 85 57 C 89 58, 92 61, 90 66 L 86 63 Z"
          fill="#66ac0d"
        />

        {/* Puffy Light-Blue Clouds */}
        <g fill="#b9e6fa">
          <path d="M 60 36 C 60 33, 65 32, 67 34 C 69 32, 74 33, 74 36 C 76 37, 76 39, 73 39 L 60 39 C 58 39, 58 37, 60 36 Z" />
          <path d="M 24 66 C 24 63, 28 62, 30 64 C 32 63, 35 64, 35 66 C 37 67, 36 69, 34 69 L 24 69 C 22 69, 22 67, 24 66 Z" />
          <path d="M 31 79 C 31 76, 36 75, 38 77 C 40 76, 43 77, 43 79 C 45 80, 44 82, 42 82 L 31 82 C 29 82, 29 80, 31 79 Z" />
          <path d="M 12 49 C 16 52, 22 53, 25 56 C 21 57, 15 55, 12 52 Z" />
        </g>

        {/* Subtle Ocean Wave Lines */}
        <g fill="none" stroke="#49b9ea" strokeWidth={1.4} strokeLinecap="round">
          <path d="M 15 60 C 19 62, 23 63, 27 63" />
          <path d="M 62 79 C 67 78, 71 76, 74 73" />
        </g>
      </g>

      {/* Crisp Globe Rim Outline */}
      <circle
        cx={50}
        cy={50}
        r={45}
        fill="none"
        stroke="#101820"
        strokeWidth={2.6}
      />
    </Sticker>
  );
}