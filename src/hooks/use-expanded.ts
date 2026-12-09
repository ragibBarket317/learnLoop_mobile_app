import { useState } from "react";

/**
 * Open/closed state for a module or milestone. It starts open only when it is the current one,
 * and opens again by itself when it becomes current (for example after the one before it is finished).
 */
export function useExpanded(isCurrent: boolean) {
  const [isExpanded, setIsExpanded] = useState(isCurrent);
  const [lastIsCurrent, setLastIsCurrent] = useState(isCurrent);

  // React's way to update state when a prop changes: compare with the last value during render.
  if (isCurrent !== lastIsCurrent) {
    setLastIsCurrent(isCurrent);
    setIsExpanded(isCurrent);
  }

  function toggle() {
    setIsExpanded(!isExpanded);
  }

  return { isExpanded, toggle };
}
