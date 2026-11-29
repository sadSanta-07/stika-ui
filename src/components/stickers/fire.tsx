import { Sticker, type StickerProps } from "@/components/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Fire({
  alt = "Orange and yellow flat vector flame icon",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={60} height={68} outline={outline} {...rest}>
      {/* Outer Orange Flame */}
      <path
        fill="#e86f00"
        d="M 36.5 5.5
           C 38.5 5.5, 40 7.5, 40.5 11
           L 41.8 22.5
           C 42 23.8, 43 24, 43.8 22.8
           L 45.2 19
           C 46.5 15.8, 50.5 16.5, 50.8 20.5
           C 51.5 30, 52.2 42, 48.5 51
           C 44.5 60, 36.5 63, 28.5 63
           C 17 63, 9 54.5, 9 43
           C 9 32, 16.5 22.5, 25 14.5
           C 29.5 10.2, 33.8 5.5, 36.5 5.5
           Z"
      />

      {/* Inner Yellow Core */}
      <path
        fill="#ffc400"
        d="M 33.8 27
           C 34.8 27, 35.5 28.2, 36 30.5
           C 37.5 37, 39.2 44.5, 36.5 49.5
           C 34 54, 29.5 55.5, 25.5 55.2
           C 19.5 54.8, 17 49.5, 17.5 44
           C 18.2 37.5, 24.5 32.5, 30.5 28.5
           C 32 27.5, 33 27, 33.8 27
           Z"
      />
    </Sticker>
  );
}