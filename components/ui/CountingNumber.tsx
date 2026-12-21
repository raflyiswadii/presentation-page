import React, { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

interface CountingNumberProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
  formatString?: "number" | "rupiah";
  as?: React.ElementType;
  [x: string]: unknown;
}

export function CountingNumber({
  value,
  suffix = "",
  duration = 1.5,
  className = "",
  formatString = "number",
  as: Component = "span",
  ...props
}: CountingNumberProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const formatRupiah = (val: number) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(val);
    };

    const format = (val: number) =>
      `${formatString === "rupiah" ? formatRupiah(Math.round(val)) : Math.round(val)}${suffix}`;

    if (reduceMotion) {
      if (ref.current) ref.current.textContent = format(value);
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      },
    });

    return controls.stop;
  }, [value, duration, suffix, formatString, reduceMotion]);

  return <Component ref={ref} className={className} {...props}>0{suffix}</Component>;
}
