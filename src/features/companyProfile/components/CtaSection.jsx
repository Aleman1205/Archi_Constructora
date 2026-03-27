import ActionLink from "../../../shared/components/ActionLink";
import MediaAsset from "../../../shared/components/MediaAsset";
import Container from "../../../shared/layout/Container";

export default function CtaSection({ section }) {
  return (
    <section id={section.id} className="relative py-24 md:py-1">
      <MediaAsset asset={section.media} overlay className="absolute inset-0 opacity-20" />
      <Container className="relative grid gap-8 border border-[color:var(--color-border)] bg-black/32 px-6 py-10 backdrop-blur-sm md:px-10 md:py-14">
        <span className="eyebrow">{section.eyebrow}</span>
        <h2 className="max-w-[140ch] text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.94] tracking-[-0.06em] text-left text-white">
          {section.title}
        </h2>
        <p className="max-w-7xl text-sm leading-7 text-justify text-[color:var(--color-text-secondary)] md:text-base">
          {section.body}
        </p>
        {section.technicalClose ? (
          <p className="max-w-7xl border-l border-[color:var(--color-border)] pl-4 text-xs leading-6 text-justify text-[color:var(--color-text-muted)]">
            {section.technicalClose}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-4">
          <ActionLink action={section.primaryAction} variant="primary" />
          <ActionLink action={section.secondaryAction} variant="secondary" />
        </div>
      </Container>
    </section>
  );
}
