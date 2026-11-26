import { Playground } from "@/components/playground/playground";

export const metadata = { title: "Playground | Stika" };

export default function PlaygroundPage() {
  return (
    <main className="min-h-dvh pt-[68px] pb-[88px] sm:pt-[74px] lg:flex lg:h-dvh lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-[70px] lg:pb-[84px]">
      <div className="mx-auto w-full px-3 sm:px-6">
        <Playground />
      </div>
    </main>
  );
}
