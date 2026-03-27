export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  titleClassName = "",
  bodyClassName = "",
}) {
  const alignment = align === "right" ? "items-end text-right" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-5 ${alignment}`.trim()}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      {title ? (
        <h2
          className={`max-w-[140ch] text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.94] tracking-[-0.05em] text-white ${titleClassName}`.trim()}
        >
          {title}
        </h2>
      ) : null}
      {body ? (
        <p
          className={`max-w-7xl text-sm leading-7 text-[color:var(--color-text-secondary)] md:text-base ${bodyClassName}`.trim()}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
