import MediaFigure from "../../../shared/components/MediaFigure";
import SectionHeading from "../../../shared/components/SectionHeading";
import Container from "../../../shared/layout/Container";

export default function TransitionSection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-1">
      <Container className="grid gap-8">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
        <div className="grid gap-6 md:grid-cols-2">
          <MediaFigure asset={section.oldAsset.asset} caption={section.oldAsset.caption} className="aspect-[4/3]" />
          <MediaFigure
            asset={section.newAsset.asset}
            caption={section.newAsset.caption}
            className="aspect-[4/3]"
          />
        </div>
        <div className="grid gap-4 border-t border-[color:var(--color-border)] pt-8 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <MediaFigure asset={section.bridgeAsset.asset} caption={section.bridgeAsset.caption} overlay className="aspect-[4/3]" />
          <div className="grid gap-4">
            {section.comparison.map(([label, oldValue, newValue]) => (
              <div key={label} className="grid gap-3 border-b border-[color:var(--color-border)] pb-4 last:border-b-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--color-text-muted)]">
                  {label}
                </span>
                <div className="grid gap-2 md:grid-cols-2">
                  <p className="text-xs leading-6 text-[color:var(--color-text-muted)]">{oldValue}</p>
                  <p className="text-xs leading-6 text-white">{newValue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
