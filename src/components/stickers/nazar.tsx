import { useId, type ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type NazarProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Nazar({
  alt = "Glossy blue Nazar evil eye amulet sticker",
  outline = 3,
  ...rest
}: NazarProps) {
  const uid = useId().replace(/:/g, "");
  const rimGrad = `naz_rim_${uid}`;
  const outerGrad = `naz_outer_${uid}`;
  const whiteGrad = `naz_white_${uid}`;
  const irisGrad = `naz_iris_${uid}`;
  const pupilGrad = `naz_pupil_${uid}`;
  const glossGrad = `naz_gloss_${uid}`;

  const dotAngles = Array.from({ length: 16 }, (_, i) => (i * 22.5 * Math.PI) / 180);

  return (
    <Sticker alt={alt} width={400} height={400} outline={outline} {...rest}>
      <defs>
        <linearGradient id={rimGrad} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={400}>
          <stop offset={0} stopColor="#FFFFFF" />
          <stop offset={1} stopColor="#DCE3F0" />
        </linearGradient>
        <radialGradient id={outerGrad} gradientUnits="userSpaceOnUse" cx={160} cy={140} r={220}>
          <stop offset={0} stopColor="#3B74F5" />
          <stop offset={0.6} stopColor="#1E46C4" />
          <stop offset={1} stopColor="#0B2282" />
        </radialGradient>
        <radialGradient id={whiteGrad} gradientUnits="userSpaceOnUse" cx={180} cy={170} r={140}>
          <stop offset={0} stopColor="#FFFFFF" />
          <stop offset={1} stopColor="#DCE6F6" />
        </radialGradient>
        <radialGradient id={irisGrad} gradientUnits="userSpaceOnUse" cx={180} cy={175} r={90}>
          <stop offset={0} stopColor="#8AD0FF" />
          <stop offset={0.6} stopColor="#3C9BF0" />
          <stop offset={1} stopColor="#1E6FCB" />
        </radialGradient>
        <radialGradient id={pupilGrad} gradientUnits="userSpaceOnUse" cx={190} cy={190} r={50}>
          <stop offset={0} stopColor="#2B3042" />
          <stop offset={1} stopColor="#000000" />
        </radialGradient>
        <linearGradient id={glossGrad} gradientUnits="userSpaceOnUse" x1={90} y1={80} x2={200} y2={200}>
          <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.85} />
          <stop offset={1} stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Outer Translucent Rim */}
      <circle cx={200} cy={200} r={171} fill={`url(#${rimGrad})`} stroke="#B8C2D4" strokeWidth={2.5} />

      {/* Royal Blue Ring */}
      <circle cx={200} cy={200} r={150} fill={`url(#${outerGrad})`} stroke="#1432A0" strokeWidth={2} />

      {/* 16 Decorative White Dots */}
      {dotAngles.map((angle, idx) => (
        <circle
          key={idx}
          cx={200 + 131 * Math.cos(angle)}
          cy={200 + 131 * Math.sin(angle)}
          r={4.2}
          fill="#FFFFFF"
          fillOpacity={0.92}
        />
      ))}

      {/* Inner White Eye Ring */}
      <circle cx={200} cy={200} r={111} fill={`url(#${whiteGrad})`} stroke="#1636A8" strokeWidth={2} />

      {/* Light Blue Iris */}
      <circle cx={200} cy={200} r={79} fill={`url(#${irisGrad})`} stroke="#829CC8" strokeWidth={1.8} />

      {/* Dark Pupil */}
      <circle cx={200} cy={200} r={43} fill={`url(#${pupilGrad})`} stroke="#5874A4" strokeWidth={2} />

      {/* Upper-Left Glass Highlight Crescent */}
      <path
        d="M84 282 A135 135 0 0 1 316 132 A150 115 0 0 0 84 282 Z"
        fill={`url(#${glossGrad})`}
      />

      {/* Specular Eye Glints */}
      <circle cx={186} cy={186} r={9} fill="#FFFFFF" fillOpacity={0.92} />
      <circle cx={214} cy={214} r={4} fill="#FFFFFF" fillOpacity={0.6} />
    </Sticker>
  );
}