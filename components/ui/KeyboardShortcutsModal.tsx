// components/ui/KeyboardShortcutsModal.tsx

"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";
import {
  KEYBOARD_SHORTCUTS,
  getShortcutsByCategory,
  getShortcutKey,
  formatShortcutKey,
} from "@/lib/shortcuts";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function KeyboardShortcutsModal({
  isOpen,
  onClose,
}: KeyboardShortcutsModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = Object.keys(getShortcutsByCategory());
  const shortcutsByCategory = getShortcutsByCategory();

  const filteredShortcuts =
    selectedCategory === "All"
      ? KEYBOARD_SHORTCUTS
      : shortcutsByCategory[selectedCategory] || [];

  const renderShortcutKey = (shortcut: any) => {
    const key = getShortcutKey(shortcut);
    const parts = formatShortcutKey(key);

    return (
      <div className="flex items-center gap-1">
        {parts.map((part, index) => (
          <div key={index} className="flex items-center gap-1">
            <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-xs font-mono">
              {part}
            </kbd>
            {index < parts.length - 1 && (
              <span className="text-gray-400">+</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Keyboard Shortcuts"
      size="xl"
    >
      <div className="flex flex-col h-[600px]">
        {/* Category Filter */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <Button
            onClick={() => setSelectedCategory("All")}
            variant={selectedCategory === "All" ? "primary" : "outline"}
            size="sm"
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "primary" : "outline"}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Shortcuts List */}
        <div className="flex-1 overflow-y-auto">
          <div className="space-y-6">
            {selectedCategory === "All" ? (
              categories.map((category) => (
                <div key={category}>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">
                    {category}
                  </h3>
                  <div className="grid gap-2">
                    {shortcutsByCategory[category]?.map((shortcut, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-2 px-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {shortcut.description}
                          </span>
                        </div>
                        {renderShortcutKey(shortcut)}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="grid gap-2">
                {filteredShortcuts.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 px-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {shortcut.description}
                      </span>
                    </div>
                    {renderShortcutKey(shortcut)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Press{" "}
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                F1
              </kbd>{" "}
              to open this dialog anytime
            </div>
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
