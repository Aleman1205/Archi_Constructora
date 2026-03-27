import Container from "../../../shared/layout/Container";
import SectionHeading from "../../../shared/components/SectionHeading";

export default function MaterialitySection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-40">
      <Container className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr]">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
        <div className="grid gap-4 md:grid-cols-2">
          {section.materials.map((material) => (
            <div
              key={material.name}
              className="grid gap-3 border border-[color:var(--color-border)] bg-white/[0.02] p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                {material.name}
              </span>
              <p className="text-sm leading-7 text-white">{material.role}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
