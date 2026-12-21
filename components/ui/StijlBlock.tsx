import type { ReactNode } from "react";
import { cn } from "./cn";

export type StijlTone = "white" | "black" | "red" | "blue" | "yellow";

const toneClasses: Record<StijlTone, string> = {
  white: "bg-stijl-white text-stijl-black",
  black: "bg-stijl-black text-stijl-white",
  red: "bg-stijl-red text-stijl-black",
  blue: "bg-stijl-blue text-stijl-white",
  yellow: "bg-stijl-yellow text-stijl-black",
};

export function StijlFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex h-full w-full flex-col border-[3px] border-stijl-black bg-stijl-white", className)}>
      {children}
    </div>
  );
}

export function StijlBlock({
  children,
  tone = "white",
  className,
}: {
  children: ReactNode;
  tone?: StijlTone;
  className?: string;
}) {
  return <div className={cn("border-2 border-stijl-black p-4 md:p-6", toneClasses[tone], className)}>{children}</div>;
}

export function StijlLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em]", className)}>{children}</p>
  );
}
