import { Camera, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Neutral placeholder standing in for real photography and video.
 *
 * REPLACE: swap each <MediaPlaceholder /> for an <img> or <video> using your
 * own asset, keeping the same wrapper classes so the layout is unchanged.
 * The `label` describes the shot we recommend for that slot.
 */
export function MediaPlaceholder({
  label,
  kind = "image",
  className,
  aspect = "aspect-[4/3]",
}: {
  label: string;
  kind?: "image" | "video";
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-navy",
        aspect,
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--color-gold) 0 1px, transparent 1px 14px)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        {kind === "video" ? (
          <Play className="size-5 text-gold" aria-hidden />
        ) : (
          <Camera className="size-5 text-gold" aria-hidden />
        )}
        <span className="text-[0.65rem] uppercase tracking-[0.22em] text-cream/70">{label}</span>
      </div>
    </div>
  );
}
