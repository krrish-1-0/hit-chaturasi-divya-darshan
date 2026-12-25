import { cn } from "../utils/cn";

interface OrnamentDividerProps {
  className?: string;
  align?: "center" | "left";
}

export function OrnamentDivider({ className, align = "center" }: OrnamentDividerProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
      aria-hidden="true"
    >
      <span
        className={cn(
          "h-px bg-[var(--border-strong)]",
          align === "center" ? "w-12 sm:w-16" : "w-10"
        )}
      />
      <span className="h-1.5 w-1.5 rotate-45 border border-[var(--accent)] opacity-80" />
      <span
        className={cn(
          "h-px bg-[var(--border-strong)]",
          align === "center" ? "w-12 sm:w-16" : "w-20 sm:w-28"
        )}
      />
    </div>
  );
}
