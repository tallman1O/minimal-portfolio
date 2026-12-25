"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";

import { useSnow } from "@/lib/snow-mode";
import { drifts } from "@/features/snow/drift";

type Flake = {
  x: number;
  y: number;
  /** 0 is far away, 1 is close: closer flakes are larger, faster and brighter. */
  near: number;
  phase: number;
};

const AREA_PER_FLAKE = 11_000;
const MAX_FLAKES = 130;

function readColors() {
  const style = getComputedStyle(document.documentElement);
  const read = (name: string) => style.getPropertyValue(name).trim();
  return {
    flake: read("--snow-flake"),
    snow: read("--snow-fill"),
    shade: read("--snow-shade"),
    line: read("--snow-line"),
  };
}

export function Snowfall() {
  return useSnow() ? <Snow /> : null;
}

function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const colors = useRef<ReturnType<typeof readColors> | null>(null);

  useEffect(() => {
    // next-themes swaps the class in its own effect, so read on the next frame
    const id = requestAnimationFrame(() => {
      colors.current = readColors();
      drifts.forEach((drift) => drift.restyle());
    });
    return () => cancelAnimationFrame(id);
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let elapsed = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;

    const spawn = (y: number): Flake => ({
      x: Math.random() * width,
      y,
      near: Math.random() ** 1.6,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(spawn(Math.random() * height));
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // A background tab pauses frames; don't let snow leap when it returns
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      if (!colors.current) return;

      const onScreen = [...drifts].filter((drift) => drift.visible);

      if (reduceMotion) {
        // No falling snow: show it already settled
        onScreen.forEach((drift) => drift.draw(Infinity, colors.current!));
        return;
      }

      onScreen.forEach((drift) => drift.measure());

      const scrolled = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const wind = Math.sin(now / 9000) * 14;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.current.flake;
      for (const flake of flakes) {
        const { near } = flake;
        // Near flakes move with the page, far ones lag behind it. Wrapping by
        // the remainder keeps them evenly spread however far the page jumps.
        const shifted = flake.y - scrolled * (0.2 + near * 0.6);
        if (scrolled !== 0 && (shifted < -6 || shifted > height + 6)) {
          const span = height + 12;
          flake.y = ((((shifted + 6) % span) + span) % span) - 6;
          flake.x = Math.random() * width;
        } else {
          flake.y = shifted;
        }
        const from = flake.y;
        flake.y += (22 + near * 46) * dt;
        flake.x += (wind * (0.4 + near) + Math.sin(now / 1400 + flake.phase) * 9) * dt;

        // Only near flakes land; the rest drift past in the background
        const landed =
          near > 0.25 &&
          Math.abs(scrolled) < 1 &&
          onScreen.some((drift) => drift.catches(flake.x, from, flake.y));

        if (landed || flake.y > height + 6) {
          Object.assign(flake, spawn(-6));
        }
        if (flake.x < -6) flake.x = width + 5;
        else if (flake.x > width + 6) flake.x = -5;

        ctx.globalAlpha = 0.35 + near * 0.6;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, 0.9 + near * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      onScreen.forEach((drift) => drift.draw(elapsed, colors.current!));
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 size-full"
    />
  );
}
