import MediaFigure from "../../../shared/components/MediaFigure";
import SectionHeading from "../../../shared/components/SectionHeading";
import Container from "../../../shared/layout/Container";

export default function GallerySection({ section }) {
  return (
    <section id={section.id} className="py-24 md:py-36">
      <Container className="grid gap-10">
        <div className="grid gap-40 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow={section.eyebrow} title={section.title} body={section.body} />
          <MediaFigure
            asset={section.feature.asset}
            caption={section.feature.caption}
            overlay
            className="aspect-[4/3]"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {section.assets.map((item) => (
            <MediaFigure
              key={`${section.id}-${item.asset.src}`}
              asset={item.asset}
              caption={item.caption}
              className="aspect-[4/3]"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
