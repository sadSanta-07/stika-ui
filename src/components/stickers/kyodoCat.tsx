import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function kyodoCat({
  alt = "Minimalist red cat head with large eyes and whiskers",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={92} outline={outline} {...rest}>
      <defs>
        <linearGradient id="redCatGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ee1c3a" />
          <stop offset="100%" stopColor="#ff4b5c" />
        </linearGradient>
      </defs>

      {/* Cat Head Silhouette with Notched Left Ear */}
      <path
        fill="url(#redCatGrad)"
        d="M 29 14
           C 29 10, 34 9, 37 13
           L 53 33
           C 55 35, 61 35, 63 33
           L 78 21
           C 82 18, 86 21, 85 26
           L 81 46
           C 84 53, 84 62, 79 69
           C 74 76, 66 79, 57 79
           L 43 79
           C 34 79, 26 76, 21 69
           C 16 62, 16 52, 22 44
           C 24 41, 25 38, 25 35
           L 28 33
           L 25 31
           L 28 29
           L 25 27
           L 27 25
           Z"
      />

      {/* White Eyes */}
      <ellipse
        cx={36.5}
        cy={56.5}
        rx={11.5}
        ry={13}
        transform="rotate(-8 36.5 56.5)"
        fill="#ffffff"
      />
      <ellipse
        cx={66.5}
        cy={57}
        rx={11.5}
        ry={13}
        transform="rotate(8 66.5 57)"
        fill="#ffffff"
      />

      {/* Red Pupils */}
      <ellipse
        cx={39.5}
        cy={55.5}
        rx={4.5}
        ry={6.5}
        transform="rotate(-6 39.5 55.5)"
        fill="url(#redCatGrad)"
      />
      <ellipse
        cx={62.5}
        cy={56}
        rx={4.5}
        ry={6.5}
        transform="rotate(6 62.5 56)"
        fill="url(#redCatGrad)"
      />

      {/* Whiskers */}
      <g stroke="url(#redCatGrad)" strokeWidth={3.5} strokeLinecap="round">
        <line x1={16.5} y1={64} x2={13} y2={65.2} />
        <line x1={17.5} y1={70.5} x2={11} y2={74.5} />
        <line x1={85} y1={63.5} x2={88.5} y2={64.7} />
        <line x1={84} y1={70} x2={90.5} y2={74} />
      </g>
    </Sticker>
  );
}