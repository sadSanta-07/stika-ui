import Link from "next/link";
import { Playground } from "@/components/playground/playground";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive React Sticker Playground",
  description:
    "Arrange built-in and custom stickers on a 16:9 stage, preview light and dark backgrounds, adjust size and rotation, and export responsive JSX.",
  alternates: {
    canonical: "/playground",
  },
  openGraph: {
    title: "Interactive React Sticker Playground | Stika",
    description:
      "Arrange built-in and custom stickers on a 16:9 stage, preview light and dark backgrounds, and export responsive JSX.",
    url: "https://stika-ui.vercel.app/playground",
  },
  twitter: {
    title: "Interactive React Sticker Playground | Stika",
    description:
      "Arrange built-in and custom stickers on a 16:9 stage, preview light and dark backgrounds, and export responsive JSX.",
  },
};

export default function PlaygroundPage() {
  return (
    <>
      <main className="min-h-dvh pt-[68px] pb-12 sm:pt-[74px]">
        <div className="mx-auto w-full px-3 sm:px-6">
          <Playground />
        </div>

        <section
          aria-labelledby="playground-guide-title"
          className="mx-auto mt-12 max-w-[1040px] px-4 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border/80 bg-card/80 p-6 shadow-2xs md:grid-cols-3">
            <div>
              <h2 id="playground-guide-title" className="text-base font-semibold text-foreground">
                16:9 Layout Stage
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Drop built-in catalog stickers or your own saved drawings onto a responsive 16:9
                canvas and drag them into position.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Backgrounds &amp; Inspector
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Switch between light and dark surfaces, pick preset gradients or upload a custom
                background image, and fine-tune size, rotation, and layer order.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Responsive JSX Export
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Copy percentage-positioned Tailwind JSX for your layout, or explore more stickers in
                the{" "}
                <Link href="/stickers" className="font-medium text-foreground underline underline-offset-4">
                  Library
                </Link>{" "}
                and{" "}
                <Link href="/docs" className="font-medium text-foreground underline underline-offset-4">
                  Docs
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
