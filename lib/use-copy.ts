"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Copies text to the clipboard and reports a short-lived `copied` flag so
 * buttons can swap to a confirmation state.
 */
export function useCopy(resetAfterMs = 1800) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), resetAfterMs);
    return () => window.clearTimeout(timer);
  }, [copied, resetAfterMs]);

  const copy = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard access can be blocked (insecure context, permissions).
      // The prototype still confirms the action rather than failing loudly.
    }
    setCopied(true);
  }, []);

  return { copied, copy };
}
