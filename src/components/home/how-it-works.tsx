import { Sticker } from "@/components/sticker";

const STEPS = [
  {
    n: "1",
    title: "Draw",
    body: "Sketch on the pad. Every drawing gets a die-cut border and a soft shadow automatically.",
  },
  {
    n: "2",
    title: "Publish",
    body: "Sign in once. You get a permanent id like david/cat@1, and old versions never change.",
  },
  {
    n: "3",
    title: "Drop",
    body: "Paste one line anywhere in your React app. The sticker loads itself and peels on hover.",
  },
];

/** A paper band across the mat: the page changes surface here so it doesn't read as one flat screen. */
export function HowItWorks() {
  return (
    <section className="bg-sheet text-ink" aria-labelledby="how-title">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
        <h2 id="how-title" className="max-w-[20ch] text-h1 font-extrabold">
          From doodle to live in a minute.
        </h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="flex flex-col items-start gap-5">
              <Sticker alt={`Step ${s.n}`} width={80} height={80} outline={5} outlineShape="round" size={76}>
                <circle cx={40} cy={40} r={40} style={{ fill: "var(--color-accent)" }} />
                <text
                  x={40}
                  y={56}
                  textAnchor="middle"
                  fontSize={46}
                  fontWeight={800}
                  style={{ fill: "var(--color-ink)", fontFamily: "var(--font-sans)" }}
                >
                  {s.n}
                </text>
              </Sticker>
              <div>
                <h3 className="text-h2 font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}