"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useWebHaptics } from "web-haptics/react";
import PullCord from "@/components/kokonutui/pull-cord";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemePullCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const { trigger } = useWebHaptics({ debug: true });
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!isClient || !resolvedTheme) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 hidden origin-top-right [@media(min-width:1216px)_and_(min-height:843px)]:block">
      <PullCord
        checked={resolvedTheme === "light"}
        onCheckedChange={(on) => {
          trigger([{ duration: 25 }], { intensity: 0.7 });
          setTheme(on ? "light" : "dark");
        }}
      />
      {/* Snow draped over the lampshade, drawn in the lamp's own coordinates */}
      <svg
        aria-hidden
        viewBox="0 0 288 360"
        className="snow-on-lamp pointer-events-none absolute inset-0 hidden size-full"
      >
        <path d="M121 74 C123 66 126 59 133 57.5 C138 54.5 150 54 156 57.5 C162 59 166 67 170 78 C167 80 165 73 161 72 C157 71 156 78 152 77 C148 76 148 69 143 69.5 C138 70 138 75 134 75 C130 75 128 69 125 71 C123 72 122 77 121 74 Z" />
      </svg>
    </div>
  );
}
