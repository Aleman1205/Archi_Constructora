import { cn } from "../lib/cn";

export default function ActionLink({ action, variant = "secondary" }) {
  if (!action) return null;

  const variants = {
    primary:
      "border-[color:rgba(255,255,255,0.18)] bg-white !text-[#141314] hover:bg-[color:rgba(255,255,255,0.92)]",
    secondary:
      "border-[color:var(--color-border-strong)] bg-white/[0.02] !text-white hover:border-[color:var(--color-accent-subtle)] hover:bg-white/[0.05]",
    subtle:
      "border-transparent bg-transparent !text-[color:var(--color-text-muted)] hover:!text-white",
  };

  return (
    <a
      href={action.href}
      className={cn(
        "inline-flex items-center justify-center border px-6 py-3 text-[11px] uppercase tracking-[0.26em] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141314]",
        variants[variant],
      )}
    >
      {action.label}
    </a>
  );
}
