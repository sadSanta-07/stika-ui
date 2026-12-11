import { optimize } from "svgo";

export function optimizeStickerSvg(svg: string): string {
  const result = optimize(svg, {
    multipass: true,
    plugins: ["preset-default"],
  });

  return result.data;
}