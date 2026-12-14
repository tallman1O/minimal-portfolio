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
    </div>
  );
}
