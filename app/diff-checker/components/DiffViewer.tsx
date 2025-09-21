"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ComparisonResults } from "./ComparisonResults";
import type { DiffResult, DiffSettings } from "@/types";

interface DiffViewerProps {
  diffResult: DiffResult;
  viewMode: "side-by-side" | "unified" | "inline";
  language: string;
  currentDiffIndex: number;
  onNavigate: (direction: "prev" | "next") => void;
  originalCode: string;
  modifiedCode: string;
  settings: DiffSettings;
}

interface StickyNavbarProps {
  currentIndex: number;
  totalDifferences: number;
  onNavigate: (direction: "prev" | "next") => void;
  stats: {
    added: number;
    removed: number;
    modified: number;
    unchanged: number;
  };
}

// Enhanced helper function to highlight character/word differences
function highlightIntraLineDifferences(
  originalText: string,
  modifiedText: string,
  algorithm: string
): {
  originalHighlighted: React.ReactNode;
  modifiedHighlighted: React.ReactNode;
} {
  // Handle empty strings
  if (!originalText && !modifiedText) {
    return { originalHighlighted: "", modifiedHighlighted: "" };
  }

  if (!originalText) {
    return {
      originalHighlighted: "",
      modifiedHighlighted: (
        <span className="bg-green-200 dark:bg-green-800/60 px-1 rounded">
          {modifiedText}
        </span>
      ),
    };
  }

  if (!modifiedText) {
    return {
      originalHighlighted: (
        <span className="bg-red-200 dark:bg-red-800/60 px-1 rounded">
          {originalText}
        </span>
      ),
      modifiedHighlighted: "",
    };
  }

  // For character-level differences
  if (algorithm === "character") {
    const originalChars = originalText.split("");
    const modifiedChars = modifiedText.split("");
    
    const originalParts: React.ReactNode[] = [];
    const modifiedParts: React.ReactNode[] = [];

    let originalIndex = 0;
    let modifiedIndex = 0;
    let keyCounter = 0;

    while (originalIndex < originalChars.length || modifiedIndex < modifiedChars.length) {
      const originalChar = originalChars[originalIndex];
      const modifiedChar = modifiedChars[modifiedIndex];

      if (originalChar === modifiedChar && originalChar !== undefined && modifiedChar !== undefined) {
        // Characters match
        originalParts.push(<span key={keyCounter}>{originalChar}</span>);
        modifiedParts.push(<span key={keyCounter}>{modifiedChar}</span>);
        originalIndex++;
        modifiedIndex++;
      } else {
        // Characters differ - highlight them
        if (originalIndex < originalChars.length) {
          originalParts.push(
            <span
              key={`orig-${keyCounter}`}
              className="bg-red-200 dark:bg-red-800/60 px-0.5 rounded"
            >
              {originalChar}
            </span>
          );
          originalIndex++;
        }
        
        if (modifiedIndex < modifiedChars.length) {
          modifiedParts.push(
            <span
              key={`mod-${keyCounter}`}
              className="bg-green-200 dark:bg-green-800/60 px-0.5 rounded"
            >
              {modifiedChar}
            </span>
          );
          modifiedIndex++;
        }
      }
      keyCounter++;
    }

    return {
      originalHighlighted: <>{originalParts}</>,
      modifiedHighlighted: <>{modifiedParts}</>,
    };
  }

  // ENHANCED word-level differences algorithm
  if (algorithm === "word") {
    // Split by word boundaries - this regex captures word characters, spaces, and punctuation separately
    const wordBoundaryRegex = /(\b\w+\b|\s+|[^\w\s]+)/g;
    
    const originalTokens = originalText.match(wordBoundaryRegex) || [];
    const modifiedTokens = modifiedText.match(wordBoundaryRegex) || [];
    
    // Create sets of actual words (ignore whitespace and punctuation for comparison)
    const originalWords = new Set(
      originalTokens.filter(token => /^\w+$/.test(token.trim()))
    );
    const modifiedWords = new Set(
      modifiedTokens.filter(token => /^\w+$/.test(token.trim()))
    );
    
    // Find common words
    const commonWords = new Set(
      Array.from(originalWords).filter(word => modifiedWords.has(word))
    );
    
    // Build highlighted content for original text
    const originalParts: React.ReactNode[] = [];
    originalTokens.forEach((token, index) => {
      if (/^\w+$/.test(token.trim())) {
        // This is a word token
        if (commonWords.has(token)) {
          // Word exists in both texts - no highlight
          originalParts.push(<span key={`orig-${index}`}>{token}</span>);
        } else {
          // Word only exists in original - highlight as removed
          originalParts.push(
            <span
              key={`orig-${index}`}
              className="bg-red-200 dark:bg-red-800/60 px-1 rounded mx-0.5"
            >
              {token}
            </span>
          );
        }
      } else {
        // Whitespace or punctuation - no highlight
        originalParts.push(<span key={`orig-${index}`}>{token}</span>);
      }
    });
    
    // Build highlighted content for modified text
    const modifiedParts: React.ReactNode[] = [];
    modifiedTokens.forEach((token, index) => {
      if (/^\w+$/.test(token.trim())) {
        // This is a word token
        if (commonWords.has(token)) {
          // Word exists in both texts - no highlight
          modifiedParts.push(<span key={`mod-${index}`}>{token}</span>);
        } else {
          // Word only exists in modified - highlight as added
          modifiedParts.push(
            <span
              key={`mod-${index}`}
              className="bg-green-200 dark:bg-green-800/60 px-1 rounded mx-0.5"
            >
              {token}
            </span>
          );
        }
      } else {
        // Whitespace or punctuation - no highlight
        modifiedParts.push(<span key={`mod-${index}`}>{token}</span>);
      }
    });

    return {
      originalHighlighted: <>{originalParts}</>,
      modifiedHighlighted: <>{modifiedParts}</>,
    };
  }

  // For line-level (default) - no intra-line highlighting
  return {
    originalHighlighted: originalText,
    modifiedHighlighted: modifiedText,
  };
}

function StickyDiffNavbar({
  currentIndex,
  totalDifferences,
  onNavigate,
  stats,
}: StickyNavbarProps) {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const diffViewerElement = document.getElementById(
        "diff-viewer-container"
      );

      if (diffViewerElement) {
        const diffViewerTop = diffViewerElement.offsetTop;
        setIsSticky(scrollPosition > diffViewerTop - 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isSticky || totalDifferences === 0) return null;

  return (
    <div className="fixed top-16 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-lg z-40 animate-slide-down backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Stats */}
          <div className="flex items-center gap-4 text-sm">
            <span className="font-medium text-gray-900 dark:text-white">
              Found {totalDifferences} differences
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>+
                {stats.added}
              </span>
              <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>-
                {stats.removed}
              </span>
              <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>~
                {stats.modified}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {currentIndex + 1} of {totalDifferences}
            </span>
            <div className="flex items-center gap-1">
              <Button
                onClick={() => onNavigate("prev")}
                disabled={currentIndex === 0}
                variant="outline"
                size="sm"
                title="Previous Difference (Shift+F3)"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Previous
              </Button>
              <Button
                onClick={() => onNavigate("next")}
                disabled={currentIndex === totalDifferences - 1}
                variant="outline"
                size="sm"
                title="Next Difference (F3)"
              >
                Next
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DiffViewer({
  diffResult,
  viewMode,
  language,
  currentDiffIndex,
  onNavigate,
  originalCode,
  modifiedCode,
  settings,
}: DiffViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const diffContainerRef = useRef<HTMLDivElement>(null);
  const { differences, stats } = diffResult;

  const changedLines = useMemo(() => {
    return differences.filter((line) => line.type !== "unchanged");
  }, [differences]);

  // Create line-by-line arrays for character/word level algorithms
  const { originalLines, modifiedLines } = useMemo(() => {
    const origLines = originalCode.split('\n');
    const modLines = modifiedCode.split('\n');
    return {
      originalLines: origLines,
      modifiedLines: modLines
    };
  }, [originalCode, modifiedCode]);

  // Scroll to current difference when index changes
  useEffect(() => {
    if (changedLines.length > 0 && diffContainerRef.current) {
      const currentDiff = changedLines[currentDiffIndex];
      if (currentDiff) {
        const diffElements =
          diffContainerRef.current.querySelectorAll("[data-diff-index]");
        const targetElement = diffElements[currentDiffIndex] as HTMLElement;

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
            inline: "nearest",
          });

          targetElement.classList.add(
            "ring-2",
            "ring-blue-500",
            "ring-opacity-50"
          );
          setTimeout(() => {
            targetElement.classList.remove(
              "ring-2",
              "ring-blue-500",
              "ring-opacity-50"
            );
          }, 2000);
        }
      }
    }
  }, [currentDiffIndex, changedLines]);

  // Handle fullscreen toggle
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Handle keyboard shortcuts for diff navigation
  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.contentEditable === "true"
      ) {
        return;
      }

      switch (e.key) {
        case "F3":
          e.preventDefault();
          if (e.shiftKey) {
            onNavigate("prev");
          } else {
            onNavigate("next");
          }
          break;
        case "F11":
          e.preventDefault();
          handleFullscreen();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyboard);
    return () => document.removeEventListener("keydown", handleKeyboard);
  }, [onNavigate]);

  const renderSideBySide = () => {
    let diffIndexCounter = 0;

    return (
      <div
        className="grid grid-cols-2 gap-0 border border-gray-200 dark:border-gray-700 rounded-b-lg overflow-hidden"
        ref={diffContainerRef}
      >
        {/* Original Column */}
        <div>
          <div className="bg-white dark:bg-gray-800">
            {differences.map((line, index) => {
              const isChanged = line.type !== "unchanged";
              const isCurrentDiff =
                isChanged && diffIndexCounter === currentDiffIndex;

              if (isChanged) {
                diffIndexCounter++;
              }

              // Get text content - use fallback to original code lines
              const originalLineNumber = line.originalLineNumber;
              const modifiedLineNumber = line.modifiedLineNumber;
              
              let originalText = line.originalLine || "";
              let modifiedText = line.modifiedLine || "";
              
              // Fallback: Get text from original source code if line data is missing
              if (!originalText && originalLineNumber && originalLines[originalLineNumber - 1] !== undefined) {
                originalText = originalLines[originalLineNumber - 1];
              }
              if (!modifiedText && modifiedLineNumber && modifiedLines[modifiedLineNumber - 1] !== undefined) {
                modifiedText = modifiedLines[modifiedLineNumber - 1];
              }

              // Apply character/word level highlighting for modified lines
              const { originalHighlighted } = 
                line.type === "modified" && settings.algorithm !== "myers"
                  ? highlightIntraLineDifferences(
                      originalText,
                      modifiedText,
                      settings.algorithm
                    )
                  : { originalHighlighted: originalText };

              return (
                <div
                  key={index}
                  data-diff-index={isChanged ? diffIndexCounter - 1 : undefined}
                  className={`flex items-start border-b border-gray-100 dark:border-gray-700 last:border-b-0 min-h-[1.5rem] transition-all duration-200 ${
                    line.type === "removed"
                      ? "bg-red-50 dark:bg-red-900/30"
                      : line.type === "modified"
                      ? "bg-yellow-50 dark:bg-yellow-900/30"
                      : "bg-white dark:bg-gray-800"
                  } ${
                    isCurrentDiff
                      ? "ring-2 ring-blue-500 ring-opacity-30 bg-blue-50 dark:bg-blue-900/20"
                      : ""
                  }`}
                >
                  <div className="w-12 text-center text-xs text-gray-400 dark:text-gray-100 py-2 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 font-mono flex-shrink-0">
                    {originalLineNumber || ""}
                  </div>
                  <div className="flex-1 p-1 font-mono text-gray-900 dark:text-gray-100 text-sm whitespace-pre-wrap overflow-x-auto leading-relaxed">
                    {originalHighlighted}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modified Column */}
        <div className="border-l border-gray-200 dark:border-gray-700">
          <div className="bg-white dark:bg-gray-800">
            {differences.map((line, index) => {
              const isChanged = line.type !== "unchanged";
              let diffIndex = -1;

              if (isChanged) {
                diffIndex =
                  differences
                    .slice(0, index + 1)
                    .filter((l) => l.type !== "unchanged").length - 1;
              }

              const isCurrentDiff = isChanged && diffIndex === currentDiffIndex;

              // Get text content - use fallback to modified code lines
              const originalLineNumber = line.originalLineNumber;
              const modifiedLineNumber = line.modifiedLineNumber;
              
              let originalText = line.originalLine || "";
              let modifiedText = line.modifiedLine || "";
              
              // Fallback: Get text from original source code if line data is missing
              if (!originalText && originalLineNumber && originalLines[originalLineNumber - 1] !== undefined) {
                originalText = originalLines[originalLineNumber - 1];
              }
              if (!modifiedText && modifiedLineNumber && modifiedLines[modifiedLineNumber - 1] !== undefined) {
                modifiedText = modifiedLines[modifiedLineNumber - 1];
              }

              // Apply character/word level highlighting for modified lines
              const { modifiedHighlighted } = 
                line.type === "modified" && settings.algorithm !== "myers"
                  ? highlightIntraLineDifferences(
                      originalText,
                      modifiedText,
                      settings.algorithm
                    )
                  : { modifiedHighlighted: modifiedText };

              return (
                <div
                  key={index}
                  data-diff-index={isChanged ? diffIndex : undefined}
                  className={`flex items-start border-b border-gray-100 dark:border-gray-700 last:border-b-0 min-h-[1.5rem] transition-all duration-200 ${
                    line.type === "added"
                      ? "bg-green-50 dark:bg-green-900/40"
                      : line.type === "modified"
                      ? "bg-yellow-50 dark:bg-yellow-900/40"
                      : "bg-white dark:bg-gray-800"
                  } ${
                    isCurrentDiff
                      ? "ring-2 ring-blue-500 ring-opacity-30 bg-blue-50 dark:bg-blue-900/20"
                      : ""
                  }`}
                >
                  <div className="w-12 text-center text-xs text-gray-400 dark:text-gray-500 py-2 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 font-mono flex-shrink-0">
                    {modifiedLineNumber || ""}
                  </div>
                  <div className="flex-1 p-1 font-mono text-gray-900 dark:text-gray-100 text-sm whitespace-pre-wrap overflow-x-auto leading-relaxed">
                    {modifiedHighlighted}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderUnified = () => {
    let diffIndexCounter = 0;

    return (
      <div
        className="border border-gray-200 dark:border-gray-700 rounded-b-lg overflow-hidden"
        ref={diffContainerRef}
      >
        <div className="bg-gray-50 dark:bg-gray-800 dark:text-gray-100 px-4 py-3 text-sm font-medium border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            </svg>
            Unified Diff
            {settings.algorithm !== "myers" && (
              <span className="text-xs opacity-75 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                {settings.algorithm} level
              </span>
            )}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800">
          {differences.map((line, index) => {
            const isChanged = line.type !== "unchanged";
            const isCurrentDiff =
              isChanged && diffIndexCounter === currentDiffIndex;

            if (isChanged) {
              diffIndexCounter++;
            }

            // Get text content with fallback
            const originalLineNumber = line.originalLineNumber;
            const modifiedLineNumber = line.modifiedLineNumber;
            
            let content = line.content || "";
            
            // Fallback for missing content
            if (!content) {
              if (line.type === "removed" && originalLineNumber && originalLines[originalLineNumber - 1] !== undefined) {
                content = originalLines[originalLineNumber - 1];
              } else if (line.type === "added" && modifiedLineNumber && modifiedLines[modifiedLineNumber - 1] !== undefined) {
                content = modifiedLines[modifiedLineNumber - 1];
              } else if (line.type === "modified") {
                if (modifiedLineNumber && modifiedLines[modifiedLineNumber - 1] !== undefined) {
                  content = modifiedLines[modifiedLineNumber - 1];
                } else if (originalLineNumber && originalLines[originalLineNumber - 1] !== undefined) {
                  content = originalLines[originalLineNumber - 1];
                }
              }
            }

            // Apply highlighting for modified lines
            let displayContent: React.ReactNode = content;
            if (line.type === "modified" && settings.algorithm !== "myers") {
              const originalText = originalLineNumber ? (originalLines[originalLineNumber - 1] || "") : "";
              const modifiedText = modifiedLineNumber ? (modifiedLines[modifiedLineNumber - 1] || "") : "";
              const { modifiedHighlighted } = highlightIntraLineDifferences(
                originalText,
                modifiedText,
                settings.algorithm
              );
              displayContent = modifiedHighlighted;
            }

            return (
              <div
                key={index}
                data-diff-index={isChanged ? diffIndexCounter - 1 : undefined}
                className={`flex items-start border-b border-gray-100 dark:border-gray-700 last:border-b-0 min-h-[1.5rem] transition-all duration-200 ${
                  line.type === "added"
                    ? "bg-green-50 dark:bg-green-900/40"
                    : line.type === "removed"
                    ? "bg-red-50 dark:bg-red-900/40"
                    : line.type === "modified"
                    ? "bg-yellow-50 dark:bg-yellow-900/40"
                    : "bg-white dark:bg-gray-800"
                } ${
                  isCurrentDiff
                    ? "ring-2 ring-blue-500 ring-opacity-30 bg-blue-50 dark:bg-blue-900/20"
                    : ""
                }`}
              >
                <div className="w-16 text-center text-xs text-gray-400 dark:text-gray-500 py-2 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 font-mono flex items-center justify-center flex-shrink-0">
                  {line.type === "added" && (
                    <span className="text-green-600 dark:text-green-400 font-bold">
                      +
                    </span>
                  )}
                  {line.type === "removed" && (
                    <span className="text-red-600 dark:text-red-400 font-bold">
                      -
                    </span>
                  )}
                  {line.type === "modified" && (
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold">
                      ~
                    </span>
                  )}
                  <span className="ml-1">
                    {originalLineNumber || modifiedLineNumber || ""}
                  </span>
                </div>
                <div className="flex-1 p-1 font-mono text-sm whitespace-pre-wrap overflow-x-auto text-gray-900 dark:text-gray-100 leading-relaxed">
                  {displayContent}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (differences.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No differences found
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          The files are identical or no changes were detected
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Sticky Navigation Bar */}
      <StickyDiffNavbar
        currentIndex={currentDiffIndex}
        totalDifferences={changedLines.length}
        onNavigate={onNavigate}
        stats={stats}
      />

      <div id="diff-viewer-container" className="space-y-0">
        {/* Comparison Results Header */}
        <ComparisonResults
          diffResult={diffResult}
          originalCode={originalCode}
          modifiedCode={modifiedCode}
          settings={settings}
          onCopy={() => {}}
          onFullscreen={handleFullscreen}
        />

        {/* Regular Navigation */}
        {changedLines.length > 0 && (
          <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium text-gray-900 dark:text-white">
                  Difference {currentDiffIndex + 1} of {changedLines.length}
                </span>
                {settings.algorithm !== "myers" && (
                  <span className="ml-2 text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                    {settings.algorithm} level
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>+
                  {stats.added} added
                </span>
                <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>-
                  {stats.removed} removed
                </span>
                <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                  <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400"></span>
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>~
                  {stats.modified} modified
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => onNavigate("prev")}
                disabled={currentDiffIndex === 0}
                variant="outline"
                size="sm"
                title="Previous Difference (Shift+F3)"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Previous
              </Button>
              <Button
                onClick={() => onNavigate("next")}
                disabled={currentDiffIndex === changedLines.length - 1}
                variant="outline"
                size="sm"
                title="Next Difference (F3)"
              >
                Next
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            </div>
          </div>
        )}

        {/* Diff Content */}
        <div className="overflow-hidden">
          {viewMode === "side-by-side" ? renderSideBySide() : renderUnified()}
        </div>
      </div>
    </>
  );
}