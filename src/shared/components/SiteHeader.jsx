import Container from "../layout/Container";

export default function SiteHeader({ companyName, onToggleMenu }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 py-4">
      <Container className="relative flex items-center justify-end">
        <button
          type="button"
          onClick={onToggleMenu}
          className="menu-link absolute left-1/2 -translate-x-1/2"
        >
          Índice
        </button>
        <div className="text-right font-mono text-[11px] uppercase tracking-[0.34em] text-[color:var(--color-text-secondary)]">
          {companyName}
        </div>
      </Container>
    </header>
  );
}
