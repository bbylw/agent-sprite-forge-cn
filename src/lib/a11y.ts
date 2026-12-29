import type { KeyboardEvent } from "react";

type Orientation = "horizontal" | "vertical" | "both";

/**
 * Roving tabindex keyboard handler for WAI-ARIA tablists and radiogroups.
 * Supports Arrow keys along the active orientation plus Home and End.
 */
export function handleRovingKeyDown(
  event: KeyboardEvent<HTMLElement>,
  index: number,
  count: number,
  onSelect: (nextIndex: number) => void,
  focusIds: string[],
  orientation: Orientation = "horizontal",
) {
  if (count <= 0) return;

  const allowHorizontal = orientation === "horizontal" || orientation === "both";
  const allowVertical = orientation === "vertical" || orientation === "both";

  let next = -1;
  if (
    (allowHorizontal && event.key === "ArrowRight") ||
    (allowVertical && event.key === "ArrowDown")
  ) {
    next = (index + 1) % count;
  } else if (
    (allowHorizontal && event.key === "ArrowLeft") ||
    (allowVertical && event.key === "ArrowUp")
  ) {
    next = (index - 1 + count) % count;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = count - 1;
  }

  if (next < 0) return;
  event.preventDefault();
  onSelect(next);
  const id = focusIds[next];
  if (id) document.getElementById(id)?.focus();
}
