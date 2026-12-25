"use client";

import { useSyncExternalStore } from "react";

import { SNOW_STORAGE_KEY } from "@/lib/snow-script";

const CHANGE_EVENT = "snowchange";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

const isSnowing = () => document.documentElement.classList.contains("snow");

export function setSnow(on: boolean) {
  document.documentElement.classList.toggle("snow", on);
  try {
    localStorage.setItem(SNOW_STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useSnow() {
  return useSyncExternalStore(subscribe, isSnowing, () => false);
}
