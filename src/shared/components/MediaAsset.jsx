import { cn } from "../lib/cn";

function BaseMedia({ className, poster, src, type, alt, priority = false }) {
  if (type === "video") {
    return (
      <video
        className={cn("h-full w-full object-cover", className)}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }

  return (
    <img
      className={cn("h-full w-full object-cover", className)}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
    />
  );
}

export default function MediaAsset({
  asset,
  className = "",
  mediaClassName = "",
  overlay = false,
  priority = false,
}) {
  if (!asset) return null;

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <BaseMedia
        alt={asset.alt}
        className={mediaClassName}
        poster={asset.poster}
        priority={priority}
        src={asset.src}
        type={asset.type}
      />
      {overlay ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141314] via-transparent to-black/12" />
      ) : null}
    </div>
  );
}
