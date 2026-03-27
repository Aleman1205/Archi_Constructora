import MediaAsset from "./MediaAsset";

export default function MediaFigure({
  asset,
  caption,
  className = "",
  figureClassName = "",
  mediaClassName = "",
  overlay = false,
  priority = false,
}) {
  return (
    <figure className={`grid gap-3 ${figureClassName}`.trim()}>
      <MediaAsset
        asset={asset}
        className={`overflow-hidden ${className}`.trim()}
        mediaClassName={mediaClassName}
        overlay={overlay}
        priority={priority}
      />
      {caption ? (
        <figcaption className="max-w-lg font-sans text-xs leading-6 text-[color:var(--color-text-muted)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
