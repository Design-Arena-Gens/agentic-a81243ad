import { clsx } from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "success" | "outline";
  className?: string;
};

export function Badge({
  children,
  variant = "default",
  className
}: BadgeProps) {
  const styles: Record<typeof variant, string> = {
    default:
      "bg-primary-500/20 text-primary-100 border border-primary-400/50",
    success: "bg-accent-500/20 text-accent-100 border border-accent-400/50",
    outline:
      "border border-slate-600/70 text-slate-200/90 bg-slate-900/40"
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em]",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
