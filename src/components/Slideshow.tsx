import { useEffect, useState } from "react";

type Slide = {
  src: string;
  label?: string;
};

export default function Slideshow({
  slides,
  intervalMs = 4000,
}: {
  slides: Slide[];
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [slides.length, intervalMs]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-ink/10 shadow-soft bg-white">
      <img
        src={slides[index].src}
        alt={slides[index].label || ""}
        className="h-full w-full object-cover transition-opacity duration-700"
      />

      {/* Overlays premium */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-gold/20" />

      {/* Label */}
      {slides[index].label && (
        <div className="absolute bottom-4 left-4">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gold" />
            <span className="font-semibold">{slides[index].label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
