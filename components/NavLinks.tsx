import Link from "next/link";
import { clsx } from "clsx";

const links = [
  { href: "#services", label: "Solutions" },
  { href: "#performance", label: "Performance" },
  { href: "#insights", label: "Insights" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" }
];

export function NavLinks({ className }: { className?: string }) {
  return (
    <nav className={clsx("hidden items-center gap-8 md:flex", className)}>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-slate-300 transition hover:text-white"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
