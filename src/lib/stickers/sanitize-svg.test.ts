import { describe, it, expect } from "vitest";
import { sanitizeSvgForPublishing } from "./sanitize-svg";
import { optimizeStickerSvg } from "./optimize-svg";
import { JSDOM } from "jsdom";

const makeSvg = (
  viewBox = "0 0 100 100",
  content = '<path d="M10 10 L90 90" fill="red"/>',
) => `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
    ${content}
  </svg>
`;

function parseSvg(svg: string) {
  const dom = new JSDOM("");
  const doc = new dom.window.DOMParser().parseFromString(svg, "image/svg+xml");

  expect(doc.querySelector("parsererror")).toBeNull();

  return doc;
}

function expectInternalReferencesToResolve(doc: Document) {
  const ids = new Set(
    Array.from(doc.querySelectorAll("[id]"))
      .map((element) => element.getAttribute("id"))
      .filter((id): id is string => id !== null),
  );

  for (const element of Array.from(doc.querySelectorAll("*"))) {
    for (const attribute of Array.from(element.attributes)) {
      const value = attribute.value;

      if (
        (attribute.name === "href" || attribute.name === "xlink:href") &&
        value.startsWith("#")
      ) {
        expect(ids.has(value.slice(1))).toBe(true);
      }

      for (const match of value.matchAll(/url\(\s*#([^)]+)\s*\)/g)) {
        expect(ids.has(match[1])).toBe(true);
      }
    }
  }
}

describe("sanitizeSvgForPublishing", () => {
  it("accepts a valid SVG", () => {
    const result = sanitizeSvgForPublishing(makeSvg());

    expect(result.svg).toContain("<svg");
    expect(result.svg).toContain("<path");
    expect(result.box).toEqual({
      x: 0,
      y: 0,
      width: 100,
      height: 100,
    });
  });

  it("normalizes wide SVG dimensions without changing aspect ratio", () => {
    const result = sanitizeSvgForPublishing(makeSvg("0 0 1400 700"));

    expect(result.box.width).toBe(700);
    expect(result.box.height).toBe(350);
    expect(result.box.width / result.box.height).toBe(2);
  });

  it("normalizes tall SVG dimensions without changing aspect ratio", () => {
    const result = sanitizeSvgForPublishing(makeSvg("0 0 700 1400"));

    expect(result.box.width).toBe(350);
    expect(result.box.height).toBe(700);
    expect(result.box.width / result.box.height).toBe(0.5);
  });

  it("does not scale SVGs already within the limit", () => {
    const result = sanitizeSvgForPublishing(makeSvg("0 0 300 200"));

    expect(result.box.width).toBe(300);
    expect(result.box.height).toBe(200);
  });

  it("preserves a non-zero viewBox origin", () => {
    const result = sanitizeSvgForPublishing(makeSvg("-20 -30 100 100"));

    expect(result.box.x).toBe(-20);
    expect(result.box.y).toBe(-30);
  });

  it("rejects empty SVG input", () => {
    expect(() => sanitizeSvgForPublishing(" ")).toThrow();
  });

  it("rejects invalid SVG input", () => {
    expect(() =>
      sanitizeSvgForPublishing("<not-an-svg></not-an-svg>"),
    ).toThrow();
  });

  it("rejects an invalid viewBox", () => {
    expect(() => sanitizeSvgForPublishing(makeSvg("0 0 -100 100"))).toThrow();
  });

  it("rejects SVGs with excessive dimensions", () => {
    expect(() =>
      sanitizeSvgForPublishing(makeSvg("0 0 2000000 100")),
    ).toThrow();
  });

  it("removes script elements", () => {
    const result = sanitizeSvgForPublishing(
      makeSvg("0 0 100 100", '<script>alert("xss")</script><path d="M0 0"/>'),
    );

    expect(result.svg).not.toMatch(/<script/i);
    expect(result.svg).toContain("<path");
  });

  it("removes foreignObject elements", () => {
    const result = sanitizeSvgForPublishing(
      makeSvg(
        "0 0 100 100",
        '<foreignObject><div>unsafe</div></foreignObject><path d="M0 0"/>',
      ),
    );

    expect(result.svg).not.toMatch(/foreignObject/i);
  });

  it("removes external references", () => {
    const result = sanitizeSvgForPublishing(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <image href="https://example.com/image.png"/>
        <path d="M0 0"/>
      </svg>
    `);

    expect(result.svg).not.toContain("https://example.com");
    expect(result.svg).toContain("<path");
  });

  it("removes unsafe external url() references", () => {
    const result = sanitizeSvgForPublishing(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <path d="M0 0" fill="url(https://example.com/evil.svg)"/>
      </svg>
    `);

    expect(result.svg).not.toContain("https://example.com");
  });
});

describe("optimizeStickerSvg", () => {
  it("returns a valid optimized SVG", () => {
    const result = optimizeStickerSvg(makeSvg());

    expect(result).toContain("<svg");
    expect(result).toContain("<path");
  });

  it("preserves the SVG viewBox", () => {
    const result = optimizeStickerSvg(makeSvg("0 0 200 100"));

    expect(result).toMatch(/viewBox=["']0 0 200 100["']/);
  });

  it("preserves rectangle geometry when optimizing", () => {
    const input = makeSvg(
      "0 0 100 100",
      '<rect x="10" y="10" width="80" height="80"/>',
    );

    const result = optimizeStickerSvg(input);

    // SVGO converts the rectangle into an equivalent path.
    // Verify the actual coordinates and dimensions survive.
    expect(result).toContain('d="M10 10h80v80H10z"');
  });

  it("can optimize an SVG more than once", () => {
    const first = optimizeStickerSvg(makeSvg());
    const second = optimizeStickerSvg(first);

    expect(second).toContain("<svg");
    expect(second).toContain("<path");
  });

  it("produces output that passes sanitization again", () => {
    const sanitized = sanitizeSvgForPublishing(makeSvg());
    const optimized = optimizeStickerSvg(sanitized.svg);
    const final = sanitizeSvgForPublishing(optimized);

    expect(final.svg).toContain("<svg");
    expect(final.svg).toContain("<path");
  });
});

describe("SVG publishing pipeline", () => {
  it("sanitizes, normalizes, optimizes, and sanitizes again", () => {
    const input = makeSvg(
      "0 0 1400 700",
      '<path d="M10 10 L90 90" fill="red"/>',
    );

    const firstPass = sanitizeSvgForPublishing(input);
    const optimized = optimizeStickerSvg(firstPass.svg);
    const finalPass = sanitizeSvgForPublishing(optimized);

    expect(finalPass.box.width).toBe(700);
    expect(finalPass.box.height).toBe(350);
    expect(finalPass.svg).toContain("<path");
    expect(Buffer.byteLength(finalPass.svg, "utf8")).toBeGreaterThan(0);
  });
});

it("preserves linear gradients and their stops", () => {
  const input = makeSvg(
    "0 0 100 100",
    `
      <defs>
        <linearGradient id="gradient1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff0000"/>
          <stop offset="100%" stop-color="#0000ff"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100"
        fill="url(#gradient1)"/>
    `,
  );

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  expect(doc.querySelector("linearGradient")).not.toBeNull();
  expect(doc.querySelectorAll("stop").length).toBe(2);

  const paintedElement = Array.from(doc.querySelectorAll("*")).find((element) =>
    element.getAttribute("fill")?.startsWith("url(#"),
  );

  expect(paintedElement).toBeDefined();

  const gradientId = doc.querySelector("linearGradient")?.getAttribute("id");

  expect(gradientId).toBeTruthy();
  expect(paintedElement?.getAttribute("fill")).toBe(`url(#${gradientId})`);

  expectInternalReferencesToResolve(doc);
});

it("preserves clip paths and their references", () => {
  const input = makeSvg(
    "0 0 100 100",
    `
      <defs>
        <clipPath id="clip1">
          <circle cx="50" cy="50" r="30"/>
        </clipPath>
      </defs>
      <rect x="0" y="0" width="100" height="100"
        fill="red" clip-path="url(#clip1)"/>
    `,
  );

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  expect(doc.querySelector("clipPath")).not.toBeNull();
  expect(doc.querySelector("[clip-path]")).not.toBeNull();

  expectInternalReferencesToResolve(doc);
});

it("preserves masks and their references", () => {
  const input = makeSvg(
    "0 0 100 100",
    `
      <defs>
        <mask id="mask1">
          <rect width="100" height="100" fill="white"/>
          <circle cx="50" cy="50" r="20" fill="black"/>
        </mask>
      </defs>
      <rect width="100" height="100"
        fill="red" mask="url(#mask1)"/>
    `,
  );

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  expect(doc.querySelector("mask")).not.toBeNull();
  expect(doc.querySelector("[mask]")).not.toBeNull();

  expectInternalReferencesToResolve(doc);
});

it("preserves internal use references or equivalent geometry", () => {
  const input = makeSvg(
    "0 0 100 100",
    `
      <defs>
        <g id="shape1">
          <path d="M0 0 L20 0 L20 20 L0 20 Z"/>
        </g>
      </defs>
      <use href="#shape1" x="10" y="10"/>
    `,
  );

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  // SVGO may retain the use reference or inline its geometry.
  expect(doc.querySelector("use") || doc.querySelector("path")).not.toBeNull();

  expectInternalReferencesToResolve(doc);
});

it("preserves opacity attributes", () => {
  const input = makeSvg(
    "0 0 100 100",
    `
      <circle cx="50" cy="50" r="40"
        fill="red" opacity="0.5"/>
    `,
  );

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  const element = doc.querySelector("circle, path");

  expect(element).not.toBeNull();

  const opacity =
    element?.getAttribute("opacity") ?? element?.getAttribute("fill-opacity");

  expect(Number(opacity)).toBeCloseTo(0.5);
});

it("preserves complex path data", () => {
  const path = "M10 50 C10 10 90 10 90 50 S10 90 10 50 Z";

  const input = makeSvg("0 0 100 100", `<path d="${path}" fill="#336699"/>`);

  const sanitized = sanitizeSvgForPublishing(input);
  const optimized = optimizeStickerSvg(sanitized.svg);
  const doc = parseSvg(optimized);

  const optimizedPath = doc.querySelector("path")?.getAttribute("d");

  expect(optimizedPath).toMatch(/[cs]/);
  expect(optimizedPath).toContain("M10 50");
  expect(optimizedPath).toContain("80 0");
});

it("rejects an excessively large viewBox origin", () => {
  const svg = makeSvg("1000001 0 100 100");

  expect(() => sanitizeSvgForPublishing(svg)).toThrow(
    "The SVG viewBox origin is too large.",
  );
});