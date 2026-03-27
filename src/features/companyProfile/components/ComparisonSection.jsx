import Container from "../../../shared/layout/Container";
import SectionHeading from "../../../shared/components/SectionHeading";

export default function ComparisonSection({ section }) {
  return (
    <section id={section.id} className="py-1 md:py-36">
      <Container className="grid gap-1">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          body={section.body}
          titleClassName="max-w-none w-full"
        />
        <div className="grid border border-[color:var(--color-border)] bg-white/[0.02]">
          {section.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-4 border-b border-[color:var(--color-border)] px-5 py-5 last:border-b-0 md:grid-cols-[180px_1fr_1fr] md:gap-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                {row.label}
              </span>
              <p className="text-sm leading-7 text-[color:var(--color-text-muted)]">{row.old}</p>
              <p className="text-sm leading-7 text-white">{row.new}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
