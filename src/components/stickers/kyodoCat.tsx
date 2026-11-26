import { useId } from "react";
import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

type KyodoCatBaseProps = Props & {
  alt: string;
  gradStart: string;
  gradEnd: string;
  eyeFill?: string;
};

function KyodoCatBase({
  alt,
  outline = 3,
  gradStart,
  gradEnd,
  eyeFill = "#ffffff",
  ...rest
}: KyodoCatBaseProps) {
  const gradId = useId();
  const fillUrl = `url(#${gradId})`;

  return (
    <Sticker alt={alt} width={100} height={92} outline={outline} {...rest}>
      <defs>
        <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={gradStart} />
          <stop offset="100%" stopColor={gradEnd} />
        </linearGradient>
      </defs>

      {/* Cat Head Silhouette with Notched Left Ear */}
      <path
        fill={fillUrl}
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

      {/* Eyes */}
      <ellipse
        cx={36.5}
        cy={56.5}
        rx={11.5}
        ry={13}
        transform="rotate(-8 36.5 56.5)"
        fill={eyeFill}
      />
      <ellipse
        cx={66.5}
        cy={57}
        rx={11.5}
        ry={13}
        transform="rotate(8 66.5 57)"
        fill={eyeFill}
      />

      {/* Pupils */}
      <ellipse
        cx={39.5}
        cy={55.5}
        rx={4.5}
        ry={6.5}
        transform="rotate(-6 39.5 55.5)"
        fill={fillUrl}
      />
      <ellipse
        cx={62.5}
        cy={56}
        rx={4.5}
        ry={6.5}
        transform="rotate(6 62.5 56)"
        fill={fillUrl}
      />

      {/* Whiskers */}
      <g stroke={fillUrl} strokeWidth={3.5} strokeLinecap="round">
        <line x1={16.5} y1={64} x2={13} y2={65.2} />
        <line x1={17.5} y1={70.5} x2={11} y2={74.5} />
        <line x1={85} y1={63.5} x2={88.5} y2={64.7} />
        <line x1={84} y1={70} x2={90.5} y2={74} />
      </g>
    </Sticker>
  );
}

/** Original Red */
export function kyodoCat({
  alt = "Minimalist red cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#ee1c3a"
      gradEnd="#ff4b5c"
      {...rest}
    />
  );
}

/** Sakura Pink */
export function KyodoCatPink({
  alt = "Minimalist pink cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#ec4899"
      gradEnd="#f472b6"
      {...rest}
    />
  );
}

/** Sunny Yellow */
export function KyodoCatYellow({
  alt = "Minimalist yellow cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#eab308"
      gradEnd="#facc15"
      {...rest}
    />
  );
}

/** Tangerine Orange */
export function KyodoCatOrange({
  alt = "Minimalist orange cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#ea580c"
      gradEnd="#fb923c"
      {...rest}
    />
  );
}

/** Matcha Green */
export function KyodoCatGreen({
  alt = "Minimalist green cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#16a34a"
      gradEnd="#4ade80"
      {...rest}
    />
  );
}

/** Fresh Mint */
export function KyodoCatMint({
  alt = "Minimalist mint cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#0d9488"
      gradEnd="#2dd4bf"
      {...rest}
    />
  );
}

/** Sky Blue */
export function KyodoCatSky({
  alt = "Minimalist sky blue cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#0284c7"
      gradEnd="#38bdf8"
      {...rest}
    />
  );
}

/** Cobalt Blue */
export function KyodoCatBlue({
  alt = "Minimalist blue cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#2563eb"
      gradEnd="#60a5fa"
      {...rest}
    />
  );
}

/** Grape Purple */
export function KyodoCatPurple({
  alt = "Minimalist purple cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#7c3aed"
      gradEnd="#a78bfa"
      {...rest}
    />
  );
}

/** Midnight Black */
export function KyodoCatBlack({
  alt = "Minimalist black cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#181715"
      gradEnd="#3f3d3a"
      {...rest}
    />
  );
}

/** Cloud Silver-White */
export function KyodoCatWhite({
  alt = "Minimalist white cat head with large eyes and whiskers",
  ...rest
}: Props) {
  return (
    <KyodoCatBase
      alt={alt}
      gradStart="#bcc2d4"
      gradEnd="#e2e6f0"
      {...rest}
    />
  );
}

export const KYODO_CATS = {
  kyodoCat,
  KyodoCatPink,
  KyodoCatYellow,
  KyodoCatOrange,
  KyodoCatGreen,
  KyodoCatMint,
  KyodoCatSky,
  KyodoCatBlue,
  KyodoCatPurple,
  KyodoCatBlack,
  KyodoCatWhite,
};