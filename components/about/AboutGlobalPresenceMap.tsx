"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

type Location = readonly [string, string, string, string, number, number];

export default function AboutGlobalPresenceMap({ locs }: { locs: readonly Location[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const getIsDarkTheme = () => {
      const htmlTheme = document.documentElement.getAttribute("data-theme");
      return htmlTheme === "dark" || document.body.classList.contains("hvx-theme-dark") || document.documentElement.classList.contains("dark");
    };

    let phi = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const isDark = getIsDarkTheme();
    const size = Math.max(320, Math.min(parent.clientWidth, 560));

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: size * 2,
      height: size * 2,
      phi: 0,
      theta: 0.2,
      dark: isDark ? 1 : 0,
      diffuse: 1.35,
      mapSamples: 16000,
      mapBrightness: isDark ? 5 : 7,
      baseColor: isDark ? [0.07, 0.1, 0.2] : [0.8, 0.86, 0.95],
      markerColor: isDark ? [1, 0.35, 0.75] : [0.9, 0.2, 0.6],
      glowColor: isDark ? [0.5, 0.1, 0.35] : [0.95, 0.72, 0.85],
      scale: 0.92,
      offset: [0, 0],
      markers: locs.map(([, , , , lat, lng]) => ({
        location: [lat, lng] as [number, number],
        size: 0.08,
      })),
      arcs: locs.map(([, , , , lat, lng], i) => {
        const next = locs[(i + 1) % locs.length];
        return {
          from: [lat, lng] as [number, number],
          to: [next[4], next[5]] as [number, number],
        };
      }),
      arcColor: isDark ? [1, 0.4, 0.8] : [0.88, 0.25, 0.62],
      arcWidth: 0.8,
      arcHeight: 0.28,
    });

    let frame = 0;
    const tick = () => {
      phi += 0.003;
      globe.update({ phi });
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (!width) return;
      const nextSize = Math.max(320, Math.min(width, 560));
      globe.update({ width: nextSize * 2, height: nextSize * 2 });
    });
    ro.observe(parent);

    const mo = new MutationObserver(() => {
      const darkNow = getIsDarkTheme();
      globe.update({
        dark: darkNow ? 1 : 0,
        mapBrightness: darkNow ? 5 : 7,
        baseColor: darkNow ? [0.07, 0.1, 0.2] : [0.8, 0.86, 0.95],
        markerColor: darkNow ? [1, 0.35, 0.75] : [0.9, 0.2, 0.6],
        glowColor: darkNow ? [0.5, 0.1, 0.35] : [0.95, 0.72, 0.85],
        arcColor: darkNow ? [1, 0.4, 0.8] : [0.88, 0.25, 0.62],
      });
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
      globe.destroy();
    };
  }, [locs]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
