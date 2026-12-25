"use client";

import { useEffect, useId, useRef } from "react";

import { useContentReady } from "@/providers/content-ready";
import { useSnow } from "@/lib/snow-mode";
import { Drift, drifts } from "@/features/snow/drift";

/**
 * Lets snow collect on the top edge of its parent. The parent must be
 * positioned and must not clip its overflow; `radius` is its corner radius.
 */
export function SnowLedge(props: { depth?: number; radius?: number }) {
  const snowing = useSnow();
  const ready = useContentReady();
  return snowing && ready ? <Ledge {...props} /> : null;
}

function Ledge({ depth = 12, radius = 0 }: { depth?: number; radius?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const id = useId();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const seed = [...id].reduce((sum, c) => sum * 7 + c.charCodeAt(0), 0) % 97;
    const drift = new Drift(canvas, depth, radius, seed);
    drift.resize(canvas.offsetWidth);
    drifts.add(drift);

    const resize = new ResizeObserver(() => drift.resize(canvas.offsetWidth));
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      drift.visible = entry.isIntersecting;
    });
    visibility.observe(canvas);

    return () => {
      drifts.delete(drift);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [depth, radius, id]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 z-20 w-full animate-in fade-in-0 duration-700"
    />
  );
}
