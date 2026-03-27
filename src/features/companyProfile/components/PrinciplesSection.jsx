import Container from "../../../shared/layout/Container";
import SectionHeading from "../../../shared/components/SectionHeading";

export default function PrinciplesSection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-36">
      <Container className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
        <div className="grid gap-4">
          {section.principles.map((principle) => (
            <div
              key={principle.title}
              className="grid gap-3 border-t border-[color:var(--color-border)] py-5 md:grid-cols-[220px_1fr]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                {principle.title}
              </span>
              <p className="text-sm leading-7 text-white">{principle.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
