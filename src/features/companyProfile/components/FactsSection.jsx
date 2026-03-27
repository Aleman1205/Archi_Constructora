import SectionHeading from "../../../shared/components/SectionHeading";
import Container from "../../../shared/layout/Container";

export default function FactsSection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
        <div className="grid gap-8">
          <div className="grid border border-[color:var(--color-border)] bg-white/[0.02]">
            {section.facts.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-2 border-b border-[color:var(--color-border)] px-5 py-5 last:border-b-0 md:grid-cols-[180px_1fr] md:gap-6"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                  {label}
                </span>
                <span className="text-sm leading-7 text-white md:text-base">{value}</span>
              </div>
            ))}
          </div>
          {section.summary ? (
            <p className="max-w-2xl text-sm leading-7 text-[color:var(--color-text-secondary)] md:text-base">
              {section.summary}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
