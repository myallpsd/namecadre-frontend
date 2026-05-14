"use client";

export function AIImage({
  prompt,
  src,
  aspect = "horizontal",
  className,
}: {
  prompt: string;
  src?: string;
  aspect?: "horizontal" | "vertical" | "square";
  className?: string;
}) {
  const ratio =
    aspect === "vertical"
      ? "aspect-[3/4]"
      : aspect === "square"
        ? "aspect-square"
        : "aspect-video";
  const w = aspect === "vertical" ? 720 : 1280;
  const h = aspect === "vertical" ? 960 : 720;

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-muted ${ratio} ${className ?? ""}`}>
      <img
        src={
          src ??
          `https://image.pollinations.ai/prompt/${encodeURIComponent(
            `${prompt}, ultra HD, 8K, professional, award-winning photography`
          )}?width=${w}&height=${h}&nologo=true&seed=77`
        }
        alt={prompt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
