import { clsx } from "clsx";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  className
}: SectionTitleProps) {
  return (
    <div className={clsx("max-w-2xl", className)}>
      <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-300">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-4xl font-semibold text-white md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}
