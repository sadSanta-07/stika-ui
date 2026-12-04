import DOMPurify from "dompurify";

export type ImportedSvg = {
  svg: string;
  width: number;
  height: number;
};

const MAX_FILE_SIZE = 1_000_000;
const MAX_NODES = 10_000;
const MAX_DIMENSION = 10_000;

export function sanitizeImportedSvg(raw: string): ImportedSvg {
  if (!raw.trim()) {
    throw new Error("The SVG file is empty.");
  }

  if (new Blob([raw]).size > MAX_FILE_SIZE) {
    throw new Error("SVG files must be smaller than 1 MB.");
  }

  const clean = DOMPurify.sanitize(raw, {
    USE_PROFILES: {
      svg: true,
      svgFilters: true,
    },
    FORBID_TAGS: [
      "script",
      "foreignObject",
      "iframe",
      "object",
      "embed",
      "audio",
      "video",
      "animate",
      "animateTransform",
      "animateMotion",
      "set",
      "style",
    ],
    FORBID_ATTR: ["style"],
  });

  const doc = new DOMParser().parseFromString(clean, "image/svg+xml");

  const root = doc.documentElement;

  if (root.localName !== "svg" || doc.querySelector("parsererror")) {
    throw new Error("This doesn't appear to be a valid SVG file.");
  }

  if (root.querySelectorAll("*").length > MAX_NODES) {
    throw new Error("This SVG contains too many elements.");
  }

  // Only permit internal SVG references such as href="#gradient".
  for (const element of Array.from(root.querySelectorAll("*"))) {
    for (const attr of Array.from(element.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim();

      if (name === "href" || name === "xlink:href") {
        if (!value.startsWith("#")) {
          element.removeAttribute(attr.name);
        }
      }

      if (
        value.toLowerCase().includes("url(") &&
        !/^url\(\s*#[-\w:.]+\s*\)$/i.test(value)
      ) {
        element.removeAttribute(attr.name);
      }
    }
  }

  const viewBox = root.getAttribute("viewBox");

  let width: number;
  let height: number;

  if (viewBox) {
    const values = viewBox
      .trim()
      .split(/[\s,]+/)
      .map(Number);

    if (
      values.length !== 4 ||
      !values.every(Number.isFinite) ||
      values[2] <= 0 ||
      values[3] <= 0
    ) {
      throw new Error("The SVG has an invalid viewBox.");
    }

    width = values[2];
    height = values[3];
  } else {
    const parseDimension = (value: string | null) => {
      if (!value) return NaN;
      return Number.parseFloat(value);
    };

    width = parseDimension(root.getAttribute("width"));
    height = parseDimension(root.getAttribute("height"));

    if (
      !Number.isFinite(width) ||
      !Number.isFinite(height) ||
      width <= 0 ||
      height <= 0
    ) {
      throw new Error(
        "The SVG needs a valid viewBox or explicit width and height.",
      );
    }

    root.setAttribute("viewBox", `0 0 ${width} ${height}`);
  }

  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error("SVG dimensions cannot exceed 10,000 units.");
  }

  root.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  return {
    svg: new XMLSerializer().serializeToString(root),
    width,
    height,
  };
}

export function toDieCutSvgString(
  svg: string,
  width: number,
  height: number,
): string {
  const outline = Math.max(
    4,
    Math.min(12, Math.round(Math.max(width, height) * 0.03)),
  );
  const paddedWidth = width + outline * 2;
  const paddedHeight = height + outline * 2;
  const embeddedSvg = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${paddedWidth}" height="${paddedHeight}" viewBox="${-outline} ${-outline} ${paddedWidth} ${paddedHeight}">
  <defs>
    <filter id="die-cut" x="${-outline}" y="${-outline}" width="${paddedWidth}" height="${paddedHeight}" filterUnits="userSpaceOnUse">
      <feMorphology in="SourceAlpha" operator="dilate" radius="${outline}" result="expanded"/>
      <feFlood flood-color="#ffffff" result="white"/>
      <feComposite in="white" in2="expanded" operator="in" result="outline"/>
      <feMerge>
        <feMergeNode in="outline"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <g filter="url(#die-cut)">
    <image x="0" y="0" width="${width}" height="${height}" href="${embeddedSvg}" xlink:href="${embeddedSvg}"/>
  </g>
</svg>`;
}
