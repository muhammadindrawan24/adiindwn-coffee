import type { ReactNode } from "react";

export function Kicker({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-gold ${className}`}
    >
      <span aria-hidden className="h-px w-8 bg-gold/50" />
      {children}
    </span>
  );
}

export const buttonStyles = {
  solid:
    "group inline-flex items-center justify-center gap-3 rounded-full bg-gold px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:bg-[#e3b98f]",
  ghost:
    "group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/80 transition-colors duration-300 hover:border-gold/60 hover:text-cream",
  outlineGold:
    "group inline-flex items-center justify-center gap-3 rounded-full border border-gold/45 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-espresso",
} as const;

export function SectionShell({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative ${className}`}>
      {children}
    </section>
  );
}
