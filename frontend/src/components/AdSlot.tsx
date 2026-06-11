import { cn } from "@/lib/utils";

interface AdSlotProps {
  className?: string;
  label?: string;
}

export function AdSlot({ className, label = "Advertisement" }: AdSlotProps) {
  return (
    <div
      className={cn(
        "flex min-h-[90px] flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border bg-surface-alt px-4 py-6 text-center",
        className
      )}
      role="complementary"
      aria-label={label}
    >
      {/* Replace this div with Google AdSense code when ready */}
      <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <span className="text-xs text-text-muted/70">Ad space reserved</span>
    </div>
  );
}
