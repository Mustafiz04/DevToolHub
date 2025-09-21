// app/diff-checker/components/ActionToolbar.tsx - MOBILE RESPONSIVE

"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { KeyboardShortcutsModal } from "@/components/ui/KeyboardShortcutsModal";
import { KEYBOARD_SHORTCUTS, getShortcutKey } from "@/lib/shortcuts";

interface ActionToolbarProps {
  onCompare: () => void;
  onClearAll: () => void;
  onExport: () => void;
  onOpenFiles?: () => void;
  onSaveDiff?: () => void;
  onToggleTheme?: () => void;
  onShowThemeSelector?: () => void;
  hasContent: boolean;
  hasDiff: boolean;
  isLoading: boolean;
}

export function ActionToolbar({
  onCompare,
  onClearAll,
  onExport,
  onOpenFiles,
  onSaveDiff,
  onToggleTheme,
  onShowThemeSelector,
  hasContent,
  hasDiff,
  isLoading,
}: ActionToolbarProps) {
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf("MAC") >= 0);
  }, []);

  const handleKeyboard = useCallback(
    (e: KeyboardEvent) => {
      // Prevent shortcuts when user is typing in input fields
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.contentEditable === "true"
      ) {
        return;
      }

      const isCtrl = isMac ? e.metaKey : e.ctrlKey;
      const isShift = e.shiftKey;
      const key = e.key.toLowerCase();

      // Handle Ctrl/Cmd + key combinations
      if (isCtrl && !isShift) {
        switch (key) {
          case "d":
            e.preventDefault();
            if (hasContent && !isLoading) {
              onCompare();
            }
            break;
          case "k":
            e.preventDefault();
            onClearAll();
            break;
          case "e":
            e.preventDefault();
            if (hasDiff) {
              onExport();
            }
            break;
          case "o":
            e.preventDefault();
            if (onOpenFiles) {
              onOpenFiles();
            }
            break;
          case "s":
            e.preventDefault();
            e.stopPropagation();
            if (onSaveDiff && hasDiff) {
              onSaveDiff();
            }
            break;
          case "t":
            e.preventDefault();
            if (onToggleTheme) {
              onToggleTheme();
            }
            break;
          case "1":
            e.preventDefault();
            // Switch to side-by-side view
            break;
          case "2":
            e.preventDefault();
            // Switch to unified view
            break;
          case "3":
            e.preventDefault();
            // Switch to inline view
            break;
          case "f":
            e.preventDefault();
            // Find functionality
            break;
          case "a":
            // Allow default select all
            break;
          case "c":
            // Allow default copy
            break;
          case "v":
            // Allow default paste
            break;
          case "z":
            // Allow default undo
            break;
          case "y":
            // Allow default redo
            break;
        }
      }

      // Handle Ctrl/Cmd + Shift + key combinations
      if (isCtrl && isShift) {
        switch (key) {
          case "t":
            e.preventDefault();
            if (onShowThemeSelector) {
              onShowThemeSelector();
            }
            break;
        }
      }

      // Handle function keys
      switch (e.key) {
        case "F1":
          e.preventDefault();
          setShowShortcuts(true);
          break;
        case "F3":
          e.preventDefault();
          // Navigation will be handled by DiffViewer
          break;
        case "F11":
          e.preventDefault();
          // Fullscreen toggle
          document.documentElement.requestFullscreen?.();
          break;
      }

      // Handle other key combinations
      if (isCtrl && key === "?") {
        e.preventDefault();
        setShowShortcuts(true);
      }
    },
    [
      hasContent,
      hasDiff,
      isLoading,
      isMac,
      onCompare,
      onClearAll,
      onExport,
      onOpenFiles,
      onSaveDiff,
      onToggleTheme,
      onShowThemeSelector,
    ]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyboard, true); // Use capture phase
    return () => document.removeEventListener("keydown", handleKeyboard, true);
  }, [handleKeyboard]);

  const renderShortcutKey = (action: string) => {
    const shortcut = KEYBOARD_SHORTCUTS.find((s) => s.action === action);
    if (!shortcut) return null;

    const key = getShortcutKey(shortcut);
    const parts = key
      .replace(/Ctrl|Cmd|Shift|Alt/g, (match) => match)
      .split("+")
      .map((k) => k.trim());

    return (
      <div className="hidden lg:flex items-center gap-1 ml-2">
        {parts.map((part, index) => (
          <div key={index} className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white/20 text-white rounded text-xs font-mono border border-white/20">
              {part}
            </kbd>
            {index < parts.length - 1 && (
              <span className="text-white/60 text-xs">+</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Fixed toolbar at bottom - Mobile responsive */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-50 no-print">
        <div className="container mx-auto px-2 sm:px-4 py-2 sm:py-4">
          {/* Mobile: Collapsible toolbar */}
          <div className="block sm:hidden">
            {/* Mobile primary actions - always visible */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 flex-1">
                <Button
                  onClick={onCompare}
                  disabled={!hasContent || isLoading}
                  variant="primary"
                  size="sm"
                  className="flex-1 min-w-0 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2"
                  style={{
                    background:
                      hasContent && !isLoading ? "#2563eb" : undefined,
                    color: hasContent && !isLoading ? "#ffffff" : undefined,
                  }}
                >
                  {isLoading ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="truncate">Computing...</span>
                    </>
                  ) : (
                    <>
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
                      <span className="truncate">Compare</span>
                    </>
                  )}
                </Button>

                <Button
                  onClick={onClearAll}
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-1 text-sm py-2 px-3"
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </Button>

                <Button
                  onClick={() => setIsExpanded(!isExpanded)}
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-1 text-sm py-2 px-2"
                >
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Mobile expanded actions */}
            {isExpanded && (
              <div className="flex flex-wrap items-center gap-2 border-t border-gray-200 dark:border-gray-700 pt-2 animate-slide-down">
                <Button
                  onClick={onExport}
                  disabled={!hasDiff}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1 text-sm"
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
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Export
                </Button>

                {onOpenFiles && (
                  <Button
                    onClick={onOpenFiles}
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-1 text-sm"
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
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                      />
                    </svg>
                    Open
                  </Button>
                )}

                <Button
                  onClick={() => setShowShortcuts(true)}
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-1 text-sm"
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
                      d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                    />
                  </svg>
                  Shortcuts
                </Button>

                {onShowThemeSelector && (
                  <Button
                    onClick={onShowThemeSelector}
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-1 text-sm"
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
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z"
                      />
                    </svg>
                    Themes
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Desktop: Full toolbar - hidden on mobile */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-3">
            {/* Primary Actions */}
            <Button
              onClick={onCompare}
              disabled={!hasContent || isLoading}
              variant="primary"
              size="lg"
              className="min-w-[140px] flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium"
              style={{
                background: hasContent && !isLoading ? "#2563eb" : undefined,
                color: hasContent && !isLoading ? "#ffffff" : undefined,
              }}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Computing...
                </>
              ) : (
                <>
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
                  Compare
                  {renderShortcutKey("compare-files")}
                </>
              )}
            </Button>

            <Button
              onClick={onClearAll}
              variant="secondary"
              size="lg"
              className="min-w-[120px] flex items-center gap-2"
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Clear All
              {renderShortcutKey("clear-all")}
            </Button>

            <Button
              onClick={onExport}
              disabled={!hasDiff}
              variant="outline"
              size="lg"
              className="min-w-[120px] flex items-center gap-2"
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
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Export
              {renderShortcutKey("export-diff")}
            </Button>

            {/* Secondary Actions */}
            <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-gray-300 dark:border-gray-600">
              {onOpenFiles && (
                <Button
                  onClick={onOpenFiles}
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-1"
                  title="Open Files (Ctrl+O)"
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
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  Open
                </Button>
              )}

              <Button
                onClick={() => setShowShortcuts(true)}
                variant="ghost"
                size="sm"
                className="flex items-center gap-1"
                title="Show Keyboard Shortcuts (F1)"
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
                    d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                  />
                </svg>
                Shortcuts
              </Button>

              {onShowThemeSelector && (
                <Button
                  onClick={onShowThemeSelector}
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-1"
                  title="Theme Selector (Ctrl+Shift+T)"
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
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z"
                    />
                  </svg>
                  Themes
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from being hidden behind fixed toolbar - responsive */}
      <div className="h-20 sm:h-24 no-print"></div>

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />
    </>
  );
}
