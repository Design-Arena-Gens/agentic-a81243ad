import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="#hero"
      className="group inline-flex items-center gap-2 text-base font-semibold tracking-wide text-white"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-lg font-bold text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
        AF
      </span>
      <span className="text-left leading-tight">
        <span className="block text-sm font-medium text-slate-300">
          ApexFin
        </span>
        <span className="block font-display text-lg">Capital</span>
      </span>
    </Link>
  );
}
