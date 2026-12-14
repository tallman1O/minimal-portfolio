"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import PullCord from "@/components/kokonutui/pull-cord";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemePullCord() {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!isClient || !resolvedTheme) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 hidden origin-top-right md:block">
      <PullCord
        checked={resolvedTheme === "light"}
        onCheckedChange={(on) => setTheme(on ? "light" : "dark")}
      />
    </div>
  );
}
