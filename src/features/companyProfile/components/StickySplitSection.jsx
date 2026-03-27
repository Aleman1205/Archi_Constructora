import MediaFigure from "../../../shared/components/MediaFigure";
import SectionHeading from "../../../shared/components/SectionHeading";
import Container from "../../../shared/layout/Container";

export default function StickySplitSection({ section }) {
  return (
    <section id={section.id} className="relative py-24 md:py-0">
      <Container className="grid gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] md:items-start lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <div className="grid gap-5">
          {section.assets.map((item) => (
            <MediaFigure
              key={`${section.id}-${item.asset.src}`}
              asset={item.asset}
              caption={item.caption}
              className="aspect-[4/3]"
              figureClassName="md:ml-10"
            />
          ))}
        </div>
        <div className="md:sticky md:top-1 md:self-start">
          <SectionHeading
            align="left"
            eyebrow={section.eyebrow}
            title={section.title}
            body={section.body}
          />
          {section.notes ? (
            <div className="mt-8 grid gap-4 border-t border-[color:var(--color-border)] pt-6">
              {section.notes.map((note) => (
                <p key={note} className="text-xs leading-6 text-[color:var(--color-text-muted)]">
                  {note}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
