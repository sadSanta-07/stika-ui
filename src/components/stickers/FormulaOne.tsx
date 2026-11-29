import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function FormulaOne({
  alt = "Formula 1 red racing logo",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={140} height={36} outline={outline} {...rest}>
      <g fill="#ee0007">
        {/* Upper Sweeping Bar of the "F" */}
        <path
          d="M 2 34
             L 25.5 10.5
             C 31 5, 37.5 2, 46 2
             L 111.5 2
             L 97.5 16
             L 48.5 16
             C 43.5 16, 40 17.5, 36.5 21
             L 23.5 34
             Z"
        />

        {/* Lower Parallel Bar of the "F" */}
        <path
          d="M 27.5 34
             L 38 23.5
             C 41.5 20, 45 18.5, 50 18.5
             L 95 18.5
             L 83 30.5
             L 52 30.5
             C 49.5 30.5, 47.5 31.5, 45.5 33.5
             L 45 34
             Z"
        />

        {/* Slanted "1" Slash Bar */}
        <polygon points="116,2 137.5,2 105.5,34 84,34" />

        {/* Crisp "TM" Mark */}
        <g transform="translate(115.5, 29.5)">
          <path d="M 0 0 L 4.2 0 L 4.2 1 L 2.7 1 L 2.7 4.5 L 1.5 4.5 L 1.5 1 L 0 1 Z" />
          <path d="M 5.2 4.5 L 5.2 0 L 6.6 0 L 7.6 2.7 L 8.6 0 L 10 0 L 10 4.5 L 8.9 4.5 L 8.9 1.6 L 8 4 L 7.2 4 L 6.3 1.6 L 6.3 4.5 Z" />
        </g>
      </g>
    </Sticker>
  );
}
