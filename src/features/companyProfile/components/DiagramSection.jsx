import Container from "../../../shared/layout/Container";
import SectionHeading from "../../../shared/components/SectionHeading";

function DiagramCard({ diagram }) {
  return (
    <div className="grid gap-4 border border-[color:var(--color-border)] bg-white/[0.02] p-5">
      <div className="grid min-h-44 place-items-center border border-[color:var(--color-border)] bg-[#111012] p-6">
        {diagram.type === "massing" ? (
          <div className="relative h-28 w-52">
            <div className="absolute bottom-0 left-0 h-16 w-28 border border-white/30 bg-white/5" />
            <div className="absolute right-0 top-0 h-20 w-24 border border-white/40 bg-white/10" />
            <div className="absolute bottom-4 left-20 h-px w-20 bg-[color:var(--color-accent-subtle)]" />
          </div>
        ) : null}
        {diagram.type === "voids" ? (
          <div className="grid h-28 w-52 grid-cols-[1.2fr_0.8fr] gap-3">
            <div className="border border-white/30 bg-white/10" />
            <div className="grid gap-3">
              <div className="border border-white/30 bg-transparent" />
              <div className="border border-white/30 bg-white/5" />
            </div>
          </div>
        ) : null}
        {diagram.type === "circulation" ? (
          <div className="relative h-28 w-52 border border-white/30">
            <div className="absolute left-6 top-6 h-16 w-24 border border-white/20" />
            <div className="absolute left-3 top-14 h-px w-40 bg-[color:var(--color-accent-subtle)]" />
            <div className="absolute right-8 top-11 h-6 w-6 border border-white/40 bg-white/10" />
          </div>
        ) : null}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
        {diagram.label}
      </span>
      <p className="text-sm leading-7 text-white">{diagram.body}</p>
    </div>
  );
}

export default function DiagramSection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-3">
      <Container className="grid gap-10">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
        <div className="grid gap-6 lg:grid-cols-3">
          {section.diagrams.map((diagram) => (
            <DiagramCard key={diagram.label} diagram={diagram} />
          ))}
        </div>
      </Container>
    </section>
  );
}
