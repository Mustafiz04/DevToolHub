// lib/shortcuts.ts

import type { KeyboardShortcut } from "@/types";

export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  // File Operations
  {
    key: "Ctrl+O",
    macKey: "Cmd+O",
    windowsKey: "Ctrl+O",
    action: "open-files",
    description: "Open Files",
    category: "File Operations",
  },
  {
    key: "Ctrl+S",
    macKey: "Cmd+S",
    windowsKey: "Ctrl+S",
    action: "save-diff",
    description: "Save Diff",
    category: "File Operations",
  },
  {
    key: "Ctrl+E",
    macKey: "Cmd+E",
    windowsKey: "Ctrl+E",
    action: "export-diff",
    description: "Export Diff",
    category: "File Operations",
  },

  // Comparison Operations
  {
    key: "Ctrl+D",
    macKey: "Cmd+D",
    windowsKey: "Ctrl+D",
    action: "compare-files",
    description: "Compare Files",
    category: "Comparison",
  },
  {
    key: "Ctrl+K",
    macKey: "Cmd+K",
    windowsKey: "Ctrl+K",
    action: "clear-all",
    description: "Clear All",
    category: "Comparison",
  },
  {
    key: "Ctrl+R",
    macKey: "Cmd+R",
    windowsKey: "Ctrl+R",
    action: "refresh-diff",
    description: "Refresh Diff",
    category: "Comparison",
  },

  // Navigation
  {
    key: "F3",
    macKey: "F3",
    windowsKey: "F3",
    action: "next-difference",
    description: "Next Difference",
    category: "Navigation",
  },
  {
    key: "Shift+F3",
    macKey: "Shift+F3",
    windowsKey: "Shift+F3",
    action: "previous-difference",
    description: "Previous Difference",
    category: "Navigation",
  },
  {
    key: "Ctrl+G",
    macKey: "Cmd+G",
    windowsKey: "Ctrl+G",
    action: "goto-line",
    description: "Go to Line",
    category: "Navigation",
  },
  {
    key: "Ctrl+Home",
    macKey: "Cmd+Home",
    windowsKey: "Ctrl+Home",
    action: "goto-start",
    description: "Go to Start",
    category: "Navigation",
  },
  {
    key: "Ctrl+End",
    macKey: "Cmd+End",
    windowsKey: "Ctrl+End",
    action: "goto-end",
    description: "Go to End",
    category: "Navigation",
  },

  // View Controls
  {
    key: "Ctrl+1",
    macKey: "Cmd+1",
    windowsKey: "Ctrl+1",
    action: "side-by-side-view",
    description: "Side by Side View",
    category: "View",
  },
  {
    key: "Ctrl+2",
    macKey: "Cmd+2",
    windowsKey: "Ctrl+2",
    action: "unified-view",
    description: "Unified View",
    category: "View",
  },
  {
    key: "Ctrl+3",
    macKey: "Cmd+3",
    windowsKey: "Ctrl+3",
    action: "inline-view",
    description: "Inline View",
    category: "View",
  },
  {
    key: "F11",
    macKey: "Cmd+Ctrl+F",
    windowsKey: "F11",
    action: "fullscreen",
    description: "Toggle Fullscreen",
    category: "View",
  },

  // Theme & Appearance
  {
    key: "Ctrl+T",
    macKey: "Cmd+T",
    windowsKey: "Ctrl+T",
    action: "toggle-theme",
    description: "Toggle Theme",
    category: "Appearance",
  },
  {
    key: "Ctrl+Shift+T",
    macKey: "Cmd+Shift+T",
    windowsKey: "Ctrl+Shift+T",
    action: "theme-selector",
    description: "Theme Selector",
    category: "Appearance",
  },
  {
    key: "Ctrl+Plus",
    macKey: "Cmd+Plus",
    windowsKey: "Ctrl+Plus",
    action: "zoom-in",
    description: "Zoom In",
    category: "Appearance",
  },
  {
    key: "Ctrl+Minus",
    macKey: "Cmd+Minus",
    windowsKey: "Ctrl+Minus",
    action: "zoom-out",
    description: "Zoom Out",
    category: "Appearance",
  },

  // Search & Find
  {
    key: "Ctrl+F",
    macKey: "Cmd+F",
    windowsKey: "Ctrl+F",
    action: "find",
    description: "Find in Files",
    category: "Search",
  },
  {
    key: "Ctrl+H",
    macKey: "Cmd+H",
    windowsKey: "Ctrl+H",
    action: "find-replace",
    description: "Find & Replace",
    category: "Search",
  },
  {
    key: "Enter",
    macKey: "Enter",
    windowsKey: "Enter",
    action: "find-next",
    description: "Find Next",
    category: "Search",
  },
  {
    key: "Shift+Enter",
    macKey: "Shift+Enter",
    windowsKey: "Shift+Enter",
    action: "find-previous",
    description: "Find Previous",
    category: "Search",
  },

  // Editor Operations
  {
    key: "Ctrl+A",
    macKey: "Cmd+A",
    windowsKey: "Ctrl+A",
    action: "select-all",
    description: "Select All",
    category: "Editor",
  },
  {
    key: "Ctrl+C",
    macKey: "Cmd+C",
    windowsKey: "Ctrl+C",
    action: "copy",
    description: "Copy",
    category: "Editor",
  },
  {
    key: "Ctrl+V",
    macKey: "Cmd+V",
    windowsKey: "Ctrl+V",
    action: "paste",
    description: "Paste",
    category: "Editor",
  },
  {
    key: "Ctrl+Z",
    macKey: "Cmd+Z",
    windowsKey: "Ctrl+Z",
    action: "undo",
    description: "Undo",
    category: "Editor",
  },
  {
    key: "Ctrl+Y",
    macKey: "Cmd+Y",
    windowsKey: "Ctrl+Y",
    action: "redo",
    description: "Redo",
    category: "Editor",
  },

  // Help & Info
  {
    key: "F1",
    macKey: "F1",
    windowsKey: "F1",
    action: "show-shortcuts",
    description: "Show Keyboard Shortcuts",
    category: "Help",
  },
  {
    key: "Ctrl+?",
    macKey: "Cmd+?",
    windowsKey: "Ctrl+?",
    action: "show-help",
    description: "Show Help",
    category: "Help",
  },
];

export function getShortcutsByCategory(): Record<string, KeyboardShortcut[]> {
  const categories: Record<string, KeyboardShortcut[]> = {};

  KEYBOARD_SHORTCUTS.forEach((shortcut) => {
    if (!categories[shortcut.category]) {
      categories[shortcut.category] = [];
    }
    categories[shortcut.category].push(shortcut);
  });

  return categories;
}

export function getShortcutKey(shortcut: KeyboardShortcut): string {
  const isMac =
    typeof navigator !== "undefined" &&
    navigator.platform.toUpperCase().indexOf("MAC") >= 0;
  return isMac
    ? shortcut.macKey || shortcut.key
    : shortcut.windowsKey || shortcut.key;
}

export function formatShortcutKey(key: string): string[] {
  return key
    .replace(/Ctrl|Cmd|Shift|Alt/g, (match) => match)
    .split("+")
    .map((k) => k.trim());
}
