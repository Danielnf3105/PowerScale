import { cn } from "@/lib/cn";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/6 px-3 py-1 text-xs font-medium text-white/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

