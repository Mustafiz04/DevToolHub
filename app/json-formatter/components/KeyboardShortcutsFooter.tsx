"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface KeyboardShortcutsFooterProps {
  onFormat: () => void;
  onMinify: () => void;
  onClear: () => void;
  onCopy: () => void;
  onUpload: () => void;
  onDownload: () => void;
  className?: string;
}

interface ShortcutKey {
  key: string;
  label: string;
  action: string;
  mac: string[];
  windows: string[];
}

export function KeyboardShortcutsFooter({
  onFormat,
  onMinify,
  onClear,
  onCopy,
  onUpload,
  onDownload,
  className,
}: KeyboardShortcutsFooterProps) {
  const [isMac, setIsMac] = useState(false);

  // Detect platform
  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf("MAC") >= 0);
  }, []);

  // Define all shortcuts
  const shortcuts: ShortcutKey[] = [
    {
      key: "format",
      label: "Format JSON",
      action: "format",
      mac: ["⌘", "Enter"],
      windows: ["Ctrl", "Enter"],
    },
    {
      key: "minify",
      label: "Minify JSON",
      action: "minify",
      mac: ["⌘", "Shift", "M"],
      windows: ["Ctrl", "Shift", "M"],
    },
    {
      key: "clear",
      label: "Clear All",
      action: "clear",
      mac: ["⌘", "K"],
      windows: ["Ctrl", "K"],
    },
    {
      key: "copy",
      label: "Copy Output",
      action: "copy",
      mac: ["⌘", "C"],
      windows: ["Ctrl", "C"],
    },
    {
      key: "upload",
      label: "Upload File",
      action: "upload",
      mac: ["⌘", "O"],
      windows: ["Ctrl", "O"],
    },
    {
      key: "download",
      label: "Download JSON",
      action: "download",
      mac: ["⌘", "S"],
      windows: ["Ctrl", "S"],
    },
    {
      key: "validate",
      label: "Validate JSON",
      action: "validate",
      mac: ["⌘", "Shift", "V"],
      windows: ["Ctrl", "Shift", "V"],
    },
    {
      key: "beautify",
      label: "Beautify",
      action: "beautify",
      mac: ["⌘", "B"],
      windows: ["Ctrl", "B"],
    },
  ];

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isCtrlOrCmd = isMac ? event.metaKey : event.ctrlKey;

      if (isCtrlOrCmd) {
        // Format JSON: Ctrl/Cmd + Enter
        if (event.key === "Enter") {
          event.preventDefault();
          onFormat();
          return;
        }

        // Minify: Ctrl/Cmd + Shift + M
        if (event.shiftKey && event.key.toLowerCase() === "m") {
          event.preventDefault();
          onMinify();
          return;
        }

        // Clear All: Ctrl/Cmd + K
        if (event.key.toLowerCase() === "k") {
          event.preventDefault();
          onClear();
          return;
        }

        // Copy: Ctrl/Cmd + C (when focused on output)
        if (event.key.toLowerCase() === "c") {
          const activeElement = document.activeElement;
          if (activeElement?.getAttribute("data-output") === "true") {
            event.preventDefault();
            onCopy();
            return;
          }
        }

        // Upload: Ctrl/Cmd + O
        if (event.key.toLowerCase() === "o") {
          event.preventDefault();
          onUpload();
          return;
        }

        // Download: Ctrl/Cmd + S
        if (event.key.toLowerCase() === "s") {
          event.preventDefault();
          onDownload();
          return;
        }

        // Validate: Ctrl/Cmd + Shift + V
        if (event.shiftKey && event.key.toLowerCase() === "v") {
          event.preventDefault();
          // Validation happens automatically, but we can trigger format
          onFormat();
          return;
        }

        // Beautify: Ctrl/Cmd + B
        if (event.key.toLowerCase() === "b") {
          event.preventDefault();
          onFormat();
          return;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMac, onFormat, onMinify, onClear, onCopy, onUpload, onDownload]);

  const renderShortcut = (shortcut: ShortcutKey) => {
    const keys = isMac ? shortcut.mac : shortcut.windows;

    return (
      <div key={shortcut.key} className="flex items-center gap-2 text-xs">
        <div className="flex items-center gap-1">
          {keys.map((key, index) => (
            <span key={index} className="flex items-center">
              <kbd className="inline-flex items-center px-2 py-1 bg-muted/60 text-muted-foreground rounded text-xs font-mono border border-border/50">
                {key}
              </kbd>
              {index < keys.length - 1 && (
                <span className="mx-1 text-muted-foreground">+</span>
              )}
            </span>
          ))}
        </div>
        <span className="text-muted-foreground hidden sm:inline">
          {shortcut.label}
        </span>
      </div>
    );
  };

  return (
    <footer
      className={cn(
        "fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-50 no-print p-3",
        className
      )}
    >
      <div className="container mx-auto">
        {/* Mobile View */}
        <div className="block sm:hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-foreground flex items-center gap-2">
              💡 Keyboard Shortcuts:
            </span>
            <div className="flex items-center gap-3">
              {shortcuts.slice(0, 3).map(renderShortcut)}
              <button
                className="text-xs text-primary hover:text-primary/80"
                onClick={() => {
                  // Toggle expanded view or show modal
                }}
              >
                +{shortcuts.length - 3} more
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View */} 
        <div className="hidden sm:block">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground flex items-center gap-2">
              ⌨️ Keyboard Shortcuts:
            </span>
            <div className="flex items-center gap-4 flex-wrap">
              {shortcuts.map(renderShortcut)}
            </div>
          </div>
        </div>

        {/* Platform indicator */}
        <div className="absolute top-1 right-1 hidden lg:block">
          <span className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded">
            {isMac ? "🍎 macOS" : "🪟 Windows"}
          </span>
        </div>
      </div>
    </footer>
  );
}

// Compact version for minimal footprint
export function CompactKeyboardShortcuts({
  onFormat,
  onMinify,
  onClear,
  onCopy,
  className,
}: Pick<
  KeyboardShortcutsFooterProps,
  "onFormat" | "onMinify" | "onClear" | "onCopy" | "className"
>) {
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf("MAC") >= 0);
  }, []);

  const compactShortcuts = [
    {
      keys: isMac ? ["⌘", "Enter"] : ["Ctrl", "Enter"],
      label: "Format JSON",
    },
    {
      keys: isMac ? ["⌘", "Shift", "M"] : ["Ctrl", "Shift", "M"],
      label: "Minify",
    },
    {
      keys: isMac ? ["⌘", "K"] : ["Ctrl", "K"],
      label: "Clear All",
    },
    {
      keys: isMac ? ["⌘", "C"] : ["Ctrl", "C"],
      label: "Copy Output",
    },
  ];

  return (
    <div
      className={cn(
        "px-4 py-2 rounded-lg border border-border/50 ",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          💡 Shortcuts:
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          {compactShortcuts.map((shortcut, index) => (
            <div key={index} className="flex items-center gap-1 text-xs">
              {shortcut.keys.map((key, keyIndex) => (
                <span key={keyIndex} className="flex items-center">
                  <kbd className="px-1.5 py-0.5 bg-background text-foreground rounded text-xs font-mono border border-border">
                    {key}
                  </kbd>
                  {keyIndex < shortcut.keys.length - 1 && (
                    <span className="mx-1 text-muted-foreground">+</span>
                  )}
                </span>
              ))}
              <span className="text-muted-foreground ml-2 hidden md:inline">
                {shortcut.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
