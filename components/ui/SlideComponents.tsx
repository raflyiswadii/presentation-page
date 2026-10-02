import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function SlideContainer({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("w-full h-full flex flex-col p-2 sm:p-3 md:p-5 lg:p-8", className)}>
      {children}
    </div>
  );
}

export function SwissGrid({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn(
      "w-full h-full overflow-hidden bg-background flex flex-col swiss-border",
      className
    )}>
      {children}
    </div>
  );
}

export function SwissHeader({
  title,
  subtitle,
  rightElement,
  inverted = false,
}: {
  title: string,
  subtitle?: string,
  rightElement?: React.ReactNode,
  inverted?: boolean,
}) {
  return (
    <header className={cn(
      "relative flex min-h-[5.5rem] shrink-0 items-center justify-center border-b px-6 py-4 text-center md:min-h-[6rem]",
      inverted ? "border-surface/15 bg-secondary" : "border-border bg-background"
    )}>
      <div>
        <h2 className={cn(
          "font-display text-xl font-medium uppercase tracking-[-0.04em] md:text-2xl",
          inverted ? "text-surface" : "text-text-primary"
        )}>
          {title}
        </h2>
        {subtitle && (
          <p className={cn(
            "mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] md:text-xs",
            inverted ? "text-surface/60" : "text-text-secondary"
          )}>
            {subtitle}
          </p>
        )}
      </div>
      {rightElement && (
        <div className={cn(
          "absolute right-6 hidden font-mono text-sm font-semibold md:block",
          inverted ? "text-surface" : "text-text-primary"
        )}>
          {rightElement}
        </div>
      )}
      <span className="absolute bottom-0 left-1/2 h-0.5 w-10 -translate-x-1/2 bg-accent" />
    </header>
  );
}
