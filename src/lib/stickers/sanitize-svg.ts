
import createDOMPurify from "dompurify";
import { JSDOM } from "jsdom";

const window = new JSDOM("").window;
const DOMPurify = createDOMPurify(
  window as unknown as Parameters<typeof createDOMPurify>[0],
);

const MAX_SVG_BYTES = 250_000;
const MAX_NODES = 10_000;
const MAX_DIMENSION = 10_000;
const MAX_AREA = 25_000_000;

export type SanitizedSvg = {
  svg: string;
  box: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

export function sanitizeSvgForPublishing(raw: string): SanitizedSvg {
  if (!raw.trim()) {
    throw new Error("The SVG is empty.");
  }

  if (Buffer.byteLength(raw, "utf8") > MAX_SVG_BYTES) {
    throw new Error("Published SVGs must be smaller than 250 KB.");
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

  const doc = new window.DOMParser().parseFromString(
    clean,
    "image/svg+xml",
  );

  const root = doc.documentElement;

  if (
    root.localName !== "svg" ||
    doc.querySelector("parsererror")
  ) {
    throw new Error("This is not a valid SVG file.");
  }

  if (root.querySelectorAll("*").length > MAX_NODES) {
    throw new Error("The SVG contains too many elements.");
  }

  // Only permit references to elements inside this SVG.
  for (const element of Array.from(root.querySelectorAll("*"))) {
    for (const attr of Array.from(element.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim();

      if (name === "href" || name === "xlink:href") {
        if (!value.startsWith("#") || value.length < 2) {
          element.removeAttribute(attr.name);
          continue;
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

  let x: number;
  let y: number;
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

    [x, y, width, height] = values;
  } else {
    const parseDimension = (value: string | null) => {
      if (!value) return NaN;

      const match = value.trim().match(
        /^(\d+(?:\.\d+)?)(?:px)?$/i,
      );

      return match ? Number(match[1]) : NaN;
    };

    x = 0;
    y = 0;
    width = parseDimension(root.getAttribute("width"));
    height = parseDimension(root.getAttribute("height"));

    if (
      !Number.isFinite(width) ||
      !Number.isFinite(height) ||
      width <= 0 ||
      height <= 0
    ) {
      throw new Error(
        "The SVG needs a valid viewBox or numeric width and height.",
      );
    }

    root.setAttribute("viewBox", `0 0 ${width} ${height}`);
  }

  if (
    width > MAX_DIMENSION ||
    height > MAX_DIMENSION ||
    width * height > MAX_AREA
  ) {
    throw new Error("The SVG dimensions are too large.");
  }

  root.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  return {
    svg: new window.XMLSerializer().serializeToString(root),
    box: { x, y, width, height },
  };
}
