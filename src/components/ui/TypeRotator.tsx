"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 1100;

/**
 * Types through `words` once, then settles on the last one and stops — a single
 * pass keeps it under WCAG 2.2.2's "no auto-updating loop" bar.
 * Server/no-JS/reduced-motion render the final word directly.
 */
export function TypeRotator({ words }: { words: readonly string[] }) {
  const final = words[words.length - 1];
  const [text, setText] = useState(final);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    (async () => {
      setDone(false);
      setText("");
      for (let w = 0; w < words.length; w++) {
        const word = words[w];
        for (let i = 1; i <= word.length; i++) {
          if (cancelled) return;
          setText(word.slice(0, i));
          await wait(TYPE_MS);
        }
        if (w === words.length - 1) break;
        await wait(HOLD_MS);
        for (let i = word.length - 1; i >= 0; i--) {
          if (cancelled) return;
          setText(word.slice(0, i));
          await wait(ERASE_MS);
        }
      }
      if (!cancelled) setDone(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [words]);

  return (
    <>
      <span aria-hidden className="text-signal">
        {text}
        <span className={done ? "opacity-0" : "animate-blink"}>▍</span>
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
}
