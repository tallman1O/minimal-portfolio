"use client";

import { IconSnowflake, IconSnowflakeOff } from "@tabler/icons-react";
import { useWebHaptics } from "web-haptics/react";

import { setSnow, useSnow } from "@/lib/snow-mode";

export function SnowToggle() {
  const snowing = useSnow();
  const { trigger } = useWebHaptics({ debug: true });
  const Icon = snowing ? IconSnowflake : IconSnowflakeOff;

  return (
    <button
      type="button"
      aria-label="Snow"
      aria-pressed={snowing}
      onClick={() => {
        trigger([{ duration: 25 }], { intensity: 0.7 });
        setSnow(!snowing);
      }}
      // The icon fills the button; the pseudo-element stretches the hit area to the whole circle
      className="relative size-full cursor-pointer rounded-full outline-none after:absolute after:-inset-1/2 after:rounded-full focus-visible:after:ring-2 focus-visible:after:ring-ring"
    >
      <Icon className="size-full" />
    </button>
  );
}
