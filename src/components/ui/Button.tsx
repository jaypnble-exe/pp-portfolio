import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: ReactNode;
  /** One `primary` (solid white) per group; everything else is `secondary`. */
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  /** Download the target instead of navigating; the value is the saved file name. */
  download?: string;
  className?: string;
}

const VARIANTS = {
  primary: "bg-text text-black",
  secondary: "border border-line-hi bg-white/6 hover:border-white/30",
};

/** Link styled as a button (all CTAs on the page navigate or download). */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  download,
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      download={download}
      className={cn(
        "inline-flex items-center gap-2 font-bold transition duration-200 hover:-translate-y-0.5",
        size === "md"
          ? "h-[42px] rounded-[13px] px-5 text-sm"
          : "h-[52px] rounded-2xl px-[26px] text-[15px]",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
