/** Smooth unless the visitor asked for reduced motion. */
export function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/**
 * Scrolls to a section and moves keyboard focus there, so the next Tab continues
 * from the destination instead of jumping back to the header.
 * Falls back to a full navigation when the section isn't on this page (e.g. the 404).
 */
export function goToSection(id: string, focusTarget?: HTMLElement | null) {
  const el = document.getElementById(id);
  if (!el) {
    window.location.assign(id === "top" ? "/" : `/#${id}`);
    return;
  }
  const target = focusTarget ?? el;
  target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  // Make it programmatically focusable just for this hop, without a visible ring
  // around a whole section, and leave no lasting tab stop behind.
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.style.outline = "none";
  target.focus({ preventScroll: true });
  history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
}
