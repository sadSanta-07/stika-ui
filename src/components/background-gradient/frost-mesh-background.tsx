import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FrostMeshBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const FrostMeshBackground = forwardRef<
  HTMLDivElement,
  FrostMeshBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="frost-mesh-background"
      className={cn("isolate overflow-hidden bg-[#FAFCFD]", !className?.includes("fixed") && "relative", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#FAFCFD_0%,#F2F8FA_50%,#EAF4F6_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(148,163,184,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:20px_20px] opacity-50"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:4px_4px] opacity-30"
      />

      {/* Soft radial mesh glows (avoids full-viewport blur filter rasterization cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_12%_8%,rgba(165,243,252,0.34),transparent_48%),radial-gradient(circle_at_88%_34%,rgba(110,231,183,0.24),transparent_46%),radial-gradient(circle_at_46%_96%,rgba(153,246,228,0.22),transparent_48%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#0F172A_1px,transparent_1px)] [background-size:6px_6px] opacity-[0.03]"
      />

      {children}
    </div>
  );
});

FrostMeshBackground.displayName = "FrostMeshBackground";

export { FrostMeshBackground };
