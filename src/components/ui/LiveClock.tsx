"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/content/profile";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timezone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const PLACEHOLDER = "--:--:-- --";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

const getSnapshot = () => formatter.format(Date.now());
const getServerSnapshot = () => PLACEHOLDER;

/** Local time in Noida. The server snapshot is used during hydration, so there's no mismatch. */
export function LiveClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <time className="tabular-nums">{time}</time>;
}
