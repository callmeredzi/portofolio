import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "red" | "silver" | "github" | "notion" | "google-drive" | "secondary" | "ghost";
}

const badgeStyles = {
  default: "bg-gray-200/50 dark:bg-white/10 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-white/20",
  red: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30",
  silver: "bg-gray-400/10 text-gray-600 dark:text-gray-300 border-gray-400/30",
  github: "bg-gray-600/50 dark:bg-gray-800/50 text-gray-200 border-gray-500 dark:border-gray-700/50",
  notion: "bg-neutral-600/50 dark:bg-neutral-800/50 text-neutral-200 border-neutral-500 dark:border-neutral-700/50",
  "google-drive": "bg-blue-900/30 text-blue-600 dark:text-blue-300 border-blue-800/50",
  secondary: "bg-gray-200/50 dark:bg-white/10 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-white/20",
  ghost: "bg-transparent text-gray-600 dark:text-gray-400 border-transparent hover:bg-gray-100 dark:hover:bg-white/5",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
        badgeStyles[variant],
        className
      )}
      {...props}
    />
  );
}
