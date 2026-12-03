"use client";

import dynamic from "next/dynamic";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

// The palette (and its icon set + full content index) is only downloaded on first open.
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });

interface PaletteContextValue {
  open: () => void;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

export function usePalette(): PaletteContextValue {
  const ctx = use(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used inside <Providers>");
  return ctx;
}

/** App-wide client concerns: owns the ⌘K / Ctrl+K command palette. */
export function Providers({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const open = useCallback(() => {
    setMounted(true);
    setPaletteOpen(true);
  }, []);
  const close = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // `key` can be undefined on synthetic events (e.g. Chrome autofill).
      if (e.repeat || e.isComposing) return;
      if (e.key?.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      // Ctrl+K is readline's "kill line" inside the terminal — leave it alone there.
      if (e.ctrlKey && !e.metaKey && (e.target as HTMLElement | null)?.closest?.("[data-terminal], dialog input"))
        return;
      e.preventDefault();
      setMounted(true);
      setPaletteOpen((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <PaletteContext value={value}>
      {children}
      {mounted && <CommandPalette open={paletteOpen} onClose={close} />}
    </PaletteContext>
  );
}
