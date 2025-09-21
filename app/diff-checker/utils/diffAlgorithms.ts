// app/diff-checker/utils/diffAlgorithms.ts

import type { DiffResult, DiffLine } from "@/types";

export function calculateMyersDiff(
  original: string,
  modified: string
): DiffResult {
  const originalLines = original.split("\n");
  const modifiedLines = modified.split("\n");

  const differences: DiffLine[] = [];
  let stats = {
    added: 0,
    removed: 0,
    modified: 0,
    unchanged: 0,
  };

  // Simple line-by-line diff implementation
  const maxLength = Math.max(originalLines.length, modifiedLines.length);

  for (let i = 0; i < maxLength; i++) {
    const originalLine = originalLines[i];
    const modifiedLine = modifiedLines[i];

    if (originalLine === undefined) {
      // Line added
      differences.push({
        type: "added",
        modifiedLine: modifiedLine,
        modifiedLineNumber: i + 1,
        content: modifiedLine,
      });
      stats.added++;
    } else if (modifiedLine === undefined) {
      // Line removed
      differences.push({
        type: "removed",
        originalLine: originalLine,
        originalLineNumber: i + 1,
        content: originalLine,
      });
      stats.removed++;
    } else if (originalLine !== modifiedLine) {
      // Line modified
      differences.push({
        type: "modified",
        originalLine: originalLine,
        modifiedLine: modifiedLine,
        originalLineNumber: i + 1,
        modifiedLineNumber: i + 1,
        content: modifiedLine,
      });
      stats.modified++;
    } else {
      // Line unchanged
      differences.push({
        type: "unchanged",
        originalLine: originalLine,
        modifiedLine: modifiedLine,
        originalLineNumber: i + 1,
        modifiedLineNumber: i + 1,
        content: originalLine,
      });
      stats.unchanged++;
    }
  }

  return { differences, stats };
}

export function calculateCharacterDiff(
  original: string,
  modified: string
): DiffResult {
  const differences: DiffLine[] = [];
  let stats = {
    added: 0,
    removed: 0,
    modified: 0,
    unchanged: 0,
  };

  // Character-by-character comparison
  const maxLength = Math.max(original.length, modified.length);
  let result = "";

  for (let i = 0; i < maxLength; i++) {
    const originalChar = original[i];
    const modifiedChar = modified[i];

    if (originalChar !== modifiedChar) {
      if (originalChar === undefined) {
        result += `+${modifiedChar}`;
        stats.added++;
      } else if (modifiedChar === undefined) {
        result += `-${originalChar}`;
        stats.removed++;
      } else {
        result += `~${modifiedChar}`;
        stats.modified++;
      }
    } else {
      result += originalChar;
      stats.unchanged++;
    }
  }

  // Convert to line-based format for consistency
  const lines = result.split("\n");
  lines.forEach((line, index) => {
    const hasChanges =
      line.includes("+") || line.includes("-") || line.includes("~");
    differences.push({
      type: hasChanges ? "modified" : "unchanged",
      content: line.replace(/[+\-~]/g, ""),
      originalLineNumber: index + 1,
      modifiedLineNumber: index + 1,
    });
  });

  return { differences, stats };
}

export function calculateWordDiff(
  original: string,
  modified: string
): DiffResult {
  const originalWords = original.split(/\s+/);
  const modifiedWords = modified.split(/\s+/);

  const differences: DiffLine[] = [];
  let stats = {
    added: 0,
    removed: 0,
    modified: 0,
    unchanged: 0,
  };

  // Word-by-word comparison
  const maxLength = Math.max(originalWords.length, modifiedWords.length);

  for (let i = 0; i < maxLength; i++) {
    const originalWord = originalWords[i];
    const modifiedWord = modifiedWords[i];

    if (originalWord === undefined) {
      differences.push({
        type: "added",
        content: modifiedWord,
        modifiedLineNumber: i + 1,
      });
      stats.added++;
    } else if (modifiedWord === undefined) {
      differences.push({
        type: "removed",
        content: originalWord,
        originalLineNumber: i + 1,
      });
      stats.removed++;
    } else if (originalWord !== modifiedWord) {
      differences.push({
        type: "modified",
        originalLine: originalWord,
        modifiedLine: modifiedWord,
        originalLineNumber: i + 1,
        modifiedLineNumber: i + 1,
        content: modifiedWord,
      });
      stats.modified++;
    } else {
      differences.push({
        type: "unchanged",
        content: originalWord,
        originalLineNumber: i + 1,
        modifiedLineNumber: i + 1,
      });
      stats.unchanged++;
    }
  }

  return { differences, stats };
}
