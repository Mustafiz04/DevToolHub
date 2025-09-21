// app/diff-checker/components/ControlPanel.tsx

"use client";

import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { SUPPORTED_LANGUAGES } from "@/app/diff-checker/utils/syntaxHighlighter";
import type { DiffSettings, DiffResult } from "@/types";

const VIEW_MODES = [
  { value: "side-by-side", label: "Side by Side" },
  { value: "unified", label: "Unified" },
  { value: "inline", label: "Inline" },
];

const ALGORITHMS = [
  { value: "myers", label: "Myers (Git Default)" },
  { value: "character", label: "Character Level" },
  { value: "word", label: "Word Level" },
];

interface ControlPanelProps {
  settings: DiffSettings;
  onSettingsChange: (settings: DiffSettings) => void;
  onLoadSample: () => void;
  diffStats?: DiffResult | null;
}

export function ControlPanel({
  settings,
  onSettingsChange,
  onLoadSample,
  diffStats,
}: ControlPanelProps) {
  const updateSetting = <K extends keyof DiffSettings>(
    key: K,
    value: DiffSettings[K]
  ) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  const languageOptions = SUPPORTED_LANGUAGES.map((lang) => ({
    value: lang.value,
    label: lang.name,
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 mb-6 shadow-sm">
      {/* Settings Row - All controls in one horizontal row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Language
          </label>
          <Select
            value={settings.language}
            onChange={(value) => updateSetting("language", value)}
            options={languageOptions}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            View Mode
          </label>
          <Select
            value={settings.viewMode}
            onChange={(value) => updateSetting("viewMode", value as any)}
            options={VIEW_MODES}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Algorithm
          </label>
          <Select
            value={settings.algorithm}
            onChange={(value) => updateSetting("algorithm", value as any)}
            options={ALGORITHMS}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Options
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.ignoreWhitespace}
                onChange={(e) =>
                  updateSetting("ignoreWhitespace", e.target.checked)
                }
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
              />
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                Ignore whitespace
              </span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.ignoreCase}
                onChange={(e) => updateSetting("ignoreCase", e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
              />
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                Ignore case
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Quick Actions & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <Button onClick={onLoadSample} variant="outline" size="sm">
            📝 Load Sample
          </Button>

          {diffStats && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">
                {diffStats.differences.length} difference
                {diffStats.differences.length !== 1 ? "s" : ""} found
              </span>
            </div>
          )}
        </div>

        {diffStats && (
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>+
              {diffStats.stats.added} added
            </span>
            <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>-
              {diffStats.stats.removed} removed
            </span>
            <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>~
              {diffStats.stats.modified} modified
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
