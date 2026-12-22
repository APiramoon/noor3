import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

interface PlaceholderBadgeProps {
  label: string;
  className?: string;
}

export function PlaceholderBadge({ label, className }: PlaceholderBadgeProps) {
  if (!brandConfig.showPlaceholderBadge) {
    return null;
  }

  return (
    <span
      className={cn(
        "border-accent/40 bg-accent-soft text-accent inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase",
        className
      )}
    >
      <span className="bg-accent h-1.5 w-1.5" aria-hidden="true" />
      {label}
    </span>
  );
}
