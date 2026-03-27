import Container from "../layout/Container";

export default function MenuOverlay({ items, open, onClose }) {
  return (
    <div
      className={[
        "fixed inset-0 z-40 transition-all duration-500",
        open ? "pointer-events-auto bg-black/60 opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 backdrop-blur-md" />
      <Container className="relative flex min-h-screen flex-col justify-center gap-10 py-24">
        <button
          type="button"
          onClick={onClose}
          className="menu-link self-start"
        >
          Cerrar
        </button>
        <nav className="grid gap-3 border-t border-[color:var(--color-border)] pt-8 md:gap-4">
          {items.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="grid gap-1 border-b border-[color:var(--color-border)] py-4 transition-colors duration-300 hover:text-white"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[clamp(1.8rem,4vw,3.2rem)] leading-[0.96] tracking-[-0.05em] text-[color:var(--color-text-secondary)]">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </Container>
    </div>
  );
}
