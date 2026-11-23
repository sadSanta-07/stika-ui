import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/config.ts", import.meta.url), "utf8");
if (src.includes("YOUR-SITE")) {
  console.error(
    "\nRefusing to publish: src/config.ts still has the placeholder URL.\n" +
      "Set STIKA_URL to your deployed site (for example https://stika.vercel.app), then try again.\n",
  );
  process.exit(1);
}
console.log("config ok");