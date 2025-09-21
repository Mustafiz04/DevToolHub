// hooks/useDiff.ts

"use client";

import { useState, useEffect, useMemo } from "react";
import {
  calculateMyersDiff,
  calculateCharacterDiff,
  calculateWordDiff,
} from "@/app/diff-checker/utils/diffAlgorithms";
import type { DiffSettings, DiffResult } from "@/types";

export function useDiff(
  originalCode: string,
  modifiedCode: string,
  settings: DiffSettings
) {
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processedOriginal = useMemo(() => {
    let processed = originalCode;
    if (settings.ignoreWhitespace) {
      processed = processed.replace(/\s+/g, " ").trim();
    }
    if (settings.ignoreCase) {
      processed = processed.toLowerCase();
    }
    return processed;
  }, [originalCode, settings.ignoreWhitespace, settings.ignoreCase]);

  const processedModified = useMemo(() => {
    let processed = modifiedCode;
    if (settings.ignoreWhitespace) {
      processed = processed.replace(/\s+/g, " ").trim();
    }
    if (settings.ignoreCase) {
      processed = processed.toLowerCase();
    }
    return processed;
  }, [modifiedCode, settings.ignoreWhitespace, settings.ignoreCase]);

  useEffect(() => {
    if (!originalCode.trim() || !modifiedCode.trim()) {
      setDiffResult(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Debounce diff calculation
    const timer = setTimeout(() => {
      try {
        let result: DiffResult;

        switch (settings.algorithm) {
          case "character":
            result = calculateCharacterDiff(
              processedOriginal,
              processedModified
            );
            break;
          case "word":
            result = calculateWordDiff(processedOriginal, processedModified);
            break;
          default:
            result = calculateMyersDiff(processedOriginal, processedModified);
        }

        setDiffResult(result);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to calculate diff"
        );
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [processedOriginal, processedModified, settings.algorithm]);

  return { diffResult, isLoading, error };
}
