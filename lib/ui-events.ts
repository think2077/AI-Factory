/** Cross-component UI events for the static directory (no router state needed). */
export type ToolSearchDetail = { query?: string; category?: string };

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function scrollToDiscover() {
  const target = document.getElementById("discover");
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function searchTools(query: string) {
  window.dispatchEvent(
    new CustomEvent<ToolSearchDetail>("tool-search", { detail: { query } })
  );
  scrollToDiscover();
}

export function selectCategory(category: string) {
  window.dispatchEvent(
    new CustomEvent<ToolSearchDetail>("tool-category", { detail: { category } })
  );
  scrollToDiscover();
}
