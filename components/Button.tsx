import Link, { type LinkProps } from "next/link";
import { clsx } from "clsx";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonBaseProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
};

type ButtonProps = LinkProps & Omit<ButtonBaseProps, keyof LinkProps>;

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300";

  const variants: Record<typeof variant, string> = {
    primary:
      "bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 text-white shadow-glow hover:from-primary-400 hover:via-primary-300 hover:to-accent-400",
    secondary:
      "border border-primary-400/70 bg-primary-500/10 text-primary-100 hover:bg-primary-500/20",
    ghost: "text-slate-200 hover:text-white"
  };

  return (
    <Link {...props} className={clsx(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
