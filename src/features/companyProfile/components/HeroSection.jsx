import ActionLink from "../../../shared/components/ActionLink";
import MediaAsset from "../../../shared/components/MediaAsset";
import Container from "../../../shared/layout/Container";

export default function HeroSection({ section }) {
  return (
    <section id={section.id} className="relative min-h-screen">
      <MediaAsset
        asset={section.media}
        priority
        overlay
        className="absolute inset-0"
        mediaClassName="scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/35 to-[#141314]" />
      <Container className="relative flex min-h-screen items-end py-20">
        <div className="grid max-w-40xl gap-8 pb-8 pt-20">
          <span className="eyebrow">{section.eyebrow}</span>
          <h1 className="max-w-[140ch] text-center text-[clamp(3.3rem,8.5vw,6.4rem)] leading-[0.92] tracking-[-0.06em] text-white">
            {section.title}
          </h1>
          <p className="max-w-20xl text-sm leading-8 text-[color:var(--color-text-secondary)] md:text-base">
            {section.body}
          </p>
          {section.caption ? (
            <p className="max-w-xl border-l border-[color:var(--color-border)] pl-4 text-xs leading-6 text-[color:var(--color-text-muted)]">
              {section.caption}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-4">
            <ActionLink action={section.primaryAction} variant="primary" />
            <ActionLink action={section.secondaryAction} variant="secondary" />
          </div>
        </div>
      </Container>
    </section>
  );
}
