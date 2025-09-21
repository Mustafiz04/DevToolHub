// components/ui/ThemeSelector.tsx

"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { useTheme } from "@/hooks/useTheme";
import { getLightThemes, getDarkThemes } from "@/lib/themes";

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ThemeSelector({ isOpen, onClose }: ThemeSelectorProps) {
  const {
    theme,
    setTheme,
    currentThemeConfig,
    setSpecificTheme,
    resolvedTheme,
  } = useTheme();
  const [selectedMode, setSelectedMode] = useState<"light" | "dark" | "system">(
    "system"
  );

  const lightThemes = getLightThemes();
  const darkThemes = getDarkThemes();

  const handleThemeSelect = (themeValue: string) => {
    setSpecificTheme(themeValue);
    onClose();
  };

  const handleModeSelect = (mode: "light" | "dark" | "system") => {
    setTheme(mode);
    setSelectedMode(mode);
  };

  const renderThemeCard = (theme: any, isSelected: boolean) => (
    <div
      key={theme.value}
      onClick={() => handleThemeSelect(theme.value)}
      className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
        isSelected
          ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
      }`}
    >
      {/* Theme Preview */}
      <div className="mb-3">
        <div
          className="w-full h-16 rounded-md border border-gray-200 dark:border-gray-600 overflow-hidden"
          style={{ backgroundColor: theme.colors.background }}
        >
          <div
            className="h-6"
            style={{ backgroundColor: theme.colors.surface }}
          >
            <div className="h-full flex items-center px-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: theme.colors.primary }}
              />
              <div
                className="w-16 h-1 ml-2 rounded"
                style={{ backgroundColor: theme.colors.text, opacity: 0.7 }}
              />
            </div>
          </div>
          <div className="p-2 space-y-1">
            <div
              className="w-full h-1 rounded"
              style={{ backgroundColor: theme.colors.text, opacity: 0.6 }}
            />
            <div
              className="w-3/4 h-1 rounded"
              style={{ backgroundColor: theme.colors.text, opacity: 0.4 }}
            />
            <div
              className="w-1/2 h-1 rounded"
              style={{ backgroundColor: theme.colors.text, opacity: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Theme Info */}
      <div className="text-center">
        <h3 className="font-medium text-sm text-gray-900 dark:text-white mb-1">
          {theme.name}
        </h3>
        <div className="flex justify-center gap-1">
          <div
            className="w-3 h-3 rounded-full border border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: theme.colors.primary }}
            title="Primary Color"
          />
          <div
            className="w-3 h-3 rounded-full border border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: theme.colors.background }}
            title="Background Color"
          />
          <div
            className="w-3 h-3 rounded-full border border-gray-300 dark:border-gray-600"
            style={{ backgroundColor: theme.colors.surface }}
            title="Surface Color"
          />
        </div>
      </div>

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Theme Selector" size="xl">
      <div className="space-y-6">
        {/* Theme Mode Selection */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Theme Mode
          </h3>
          <div className="flex gap-2">
            <Button
              onClick={() => handleModeSelect("light")}
              variant={theme === "light" ? "primary" : "outline"}
              size="sm"
              className="flex items-center gap-2"
            >
              ☀️ Light
            </Button>
            <Button
              onClick={() => handleModeSelect("dark")}
              variant={theme === "dark" ? "primary" : "outline"}
              size="sm"
              className="flex items-center gap-2"
            >
              🌙 Dark
            </Button>
            <Button
              onClick={() => handleModeSelect("system")}
              variant={theme === "system" ? "primary" : "outline"}
              size="sm"
              className="flex items-center gap-2"
            >
              💻 System
            </Button>
          </div>
        </div>

        {/* Light Themes */}
        {(resolvedTheme === "light" || theme === "light") && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Light Themes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {lightThemes.map((themeOption) =>
                renderThemeCard(
                  themeOption,
                  currentThemeConfig.value === themeOption.value
                )
              )}
            </div>
          </div>
        )}

        {/* Dark Themes */}
        {(resolvedTheme === "dark" || theme === "dark") && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Dark Themes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {darkThemes.map((themeOption) =>
                renderThemeCard(
                  themeOption,
                  currentThemeConfig.value === themeOption.value
                )
              )}
            </div>
          </div>
        )}

        {/* Current Theme Info */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">
                Current: {currentThemeConfig.name}
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Mode: {theme} • Resolved: {resolvedTheme}
              </p>
            </div>
            <Button onClick={onClose}>Done</Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
