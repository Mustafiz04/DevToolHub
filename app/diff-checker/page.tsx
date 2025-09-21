// app/diff-checker/page.tsx - MOBILE RESPONSIVE FIXED

"use client";

import { useState, useCallback, useEffect } from "react";
import { DiffViewer } from "./components/DiffViewer";
import { CodeEditor } from "./components/CodeEditor";
import { ControlPanel } from "./components/ControlPanel";
import { ActionToolbar } from "./components/ActionToolbar";
import { FileUpload } from "./components/FileUpload";
import { ExportModal } from "./components/ExportModal";
import { ThemeSelector } from "@/components/ui/ThemeSelector";
import { FeaturesSection } from "@/components/FeaturesSection";
import { useDiff } from "@/hooks/useDiff";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useTheme } from "@/hooks/useTheme";
import { detectLanguageFromExtension } from "@/lib/utils";
import type { DiffSettings } from "@/types";

const SAMPLE_CODE = {
  javascript: {
    original: `function fibonacci(n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));
// Output: 55`,
    modified: `function fibonacci(n) {
    if (n <= 1) {
        return n;
    }
    
    // Use memoization for better performance
    const memo = {};
    
    function fibonacciMemo(num) {
        if (num in memo) return memo[num];
        if (num <= 1) return num;
        memo[num] = fibonacciMemo(num - 1) + fibonacciMemo(num - 2);
        return memo[num];
    }
    
    return fibonacciMemo(n);
}

console.log(fibonacci(10));
console.log("Optimized version with memoization");
// Output: 55
// Output: Optimized version with memoization`,
  },
};

export default function DiffCheckerPage() {
  const [originalCode, setOriginalCode] = useState("");
  const [modifiedCode, setModifiedCode] = useState("");
  const [settings, setSettings] = useLocalStorage<DiffSettings>(
    "diff-settings",
    {
      language: "auto",
      viewMode: "side-by-side",
      algorithm: "myers",
      ignoreWhitespace: false,
      ignoreCase: false,
      theme: "github-light",
    }
  );
  const [showExportModal, setShowExportModal] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [currentDiffIndex, setCurrentDiffIndex] = useState(0);

  const { theme, setTheme, setSpecificTheme, resolvedTheme } = useTheme();
  const { diffResult, isLoading, error } = useDiff(
    originalCode,
    modifiedCode,
    settings
  );

  // Check for shared diff data in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedData = urlParams.get("shared");

    if (sharedData) {
      try {
        const decodedData = JSON.parse(atob(sharedData));
        setOriginalCode(decodedData.original || "");
        setModifiedCode(decodedData.modified || "");
        if (decodedData.settings) {
          setSettings(decodedData.settings);
        }
      } catch (error) {
        console.error("Failed to parse shared data:", error);
      }
    }
  }, [setSettings]);

  const handleCompare = useCallback(() => {
    if (!originalCode.trim() || !modifiedCode.trim()) {
      // Create a more user-friendly notification
      const notification = document.createElement("div");
      notification.className =
        "fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-auto bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded-lg shadow-lg z-50 animate-slide-down";
      notification.innerHTML = `
        <div class="flex items-center gap-2 text-sm sm:text-base">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>Please provide both original and modified code to compare</span>
        </div>
      `;
      document.body.appendChild(notification);
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 3000);
      return;
    }
    // Diff calculation is handled by the useDiff hook
    setCurrentDiffIndex(0);
  }, [originalCode, modifiedCode]);

  const handleClearAll = useCallback(() => {
    setOriginalCode("");
    setModifiedCode("");
    setCurrentDiffIndex(0);
  }, []);

  const handleLoadSample = useCallback(() => {
    const sample = SAMPLE_CODE.javascript;
    setOriginalCode(sample.original);
    setModifiedCode(sample.modified);
    setSettings({ ...settings, language: "javascript" });
  }, [setSettings, settings]);

  const handleFileUpload = useCallback(
    (files: { original?: File; modified?: File }) => {
      if (files.original) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = (e.target?.result as string) || "";
          setOriginalCode(content);

          // Auto-detect language from filename
          const detectedLang = detectLanguageFromExtension(
            files.original!.name
          );
          if (detectedLang !== "plaintext") {
            setSettings({ ...settings, language: detectedLang });
          }
        };
        reader.readAsText(files.original);
      }

      if (files.modified) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = (e.target?.result as string) || "";
          setModifiedCode(content);

          // Auto-detect language from filename
          const detectedLang = detectLanguageFromExtension(
            files.modified!.name
          );
          if (detectedLang !== "plaintext") {
            setSettings({ ...settings, language: detectedLang });
          }
        };
        reader.readAsText(files.modified);
      }
    },
    [setSettings]
  );

  const navigateDifference = useCallback(
    (direction: "prev" | "next") => {
      if (!diffResult?.differences.length) return;

      const changedLines = diffResult.differences.filter(
        (d) => d.type !== "unchanged"
      );
      const newIndex =
        direction === "next"
          ? Math.min(currentDiffIndex + 1, changedLines.length - 1)
          : Math.max(currentDiffIndex - 1, 0);

      setCurrentDiffIndex(newIndex);
    },
    [diffResult, currentDiffIndex]
  );

  const handleOpenFiles = useCallback(() => {
    // Trigger file input click
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.accept =
      ".js,.ts,.py,.java,.cpp,.cs,.php,.rb,.go,.rs,.html,.css,.json,.xml,.sql,.yml,.yaml,.md,.txt";
    input.onchange = (e) => {
      const files = Array.from((e.target as HTMLInputElement).files || []);
      if (files.length >= 1) {
        handleFileUpload({
          original: files[0],
          modified: files[1],
        });
      }
    };
    input.click();
  }, [handleFileUpload]);

  const handleToggleTheme = useCallback(() => {
    // Cycle through theme modes
    if (theme === "light") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("system");
    } else {
      setTheme("light");
    }
  }, [theme, setTheme]);

  const hasContent = !!(originalCode.trim() && modifiedCode.trim());

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 pb-32 sm:pb-24">
        {" "}
        {/* Extra padding for mobile toolbar */}
        <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Advanced Code Diff Checker
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 px-4">
              Compare code files with advanced algorithms, syntax highlighting,
              and powerful navigation tools
            </p>
          </div>

          {/* Control Panel - Settings in one row */}
          <ControlPanel
            settings={settings}
            onSettingsChange={setSettings}
            onLoadSample={handleLoadSample}
            diffStats={diffResult}
          />

          {/* File Upload */}
          <FileUpload onFileUpload={handleFileUpload} />

          {/* Code Editors - Mobile-responsive layout */}
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Original Code Editor */}
              <div className="h-[300px] sm:h-[400px] lg:h-[500px]">
                <CodeEditor
                  value={originalCode}
                  onChange={setOriginalCode}
                  language={
                    settings.language === "auto"
                      ? "plaintext"
                      : settings.language
                  }
                  placeholder="Paste your original code here or upload a file..."
                  title="Original Code"
                />
              </div>

              {/* Modified Code Editor */}
              <div className="h-[300px] sm:h-[400px] lg:h-[500px]">
                <CodeEditor
                  value={modifiedCode}
                  onChange={setModifiedCode}
                  language={
                    settings.language === "auto"
                      ? "plaintext"
                      : settings.language
                  }
                  placeholder="Paste your modified code here or upload a file..."
                  title="Modified Code"
                />
              </div>
            </div>
          </div>

          {/* Diff Viewer with Comparison Results Header */}
          {diffResult && (
            <div className="mb-4 sm:mb-6">
              <DiffViewer
                diffResult={diffResult}
                viewMode={settings.viewMode}
                language={settings.language}
                currentDiffIndex={currentDiffIndex}
                onNavigate={navigateDifference}
                originalCode={originalCode}
                modifiedCode={modifiedCode}
                settings={settings}
              />
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-8 sm:py-12 px-4">
              <div className="inline-flex flex-col sm:flex-row items-center gap-3 text-gray-600 dark:text-gray-300">
                <div className="relative">
                  <div className="w-8 h-8 border-3 border-primary-200 dark:border-primary-800 border-t-primary-600 dark:border-t-primary-400 rounded-full animate-spin"></div>
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-base sm:text-lg font-medium">
                    Calculating differences...
                  </span>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Using {settings.algorithm} algorithm • {settings.language}{" "}
                    language
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6 animate-slide-up mx-2 sm:mx-0">
              <div className="flex items-start gap-3 text-red-800 dark:text-red-200">
                <svg
                  className="w-6 h-6 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <h3 className="font-semibold text-base sm:text-lg">
                    Diff Calculation Error
                  </h3>
                  <p className="text-sm mt-2 break-words">{error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-3 text-sm underline hover:no-underline"
                  >
                    Reload page and try again
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Empty State - Mobile optimized */}
          {!hasContent && !isLoading && !error && (
            <div className="text-center py-12 sm:py-20 px-4">
              <div className="text-6xl sm:text-8xl mb-4 sm:mb-6 animate-pulse-subtle">
                📝
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                Ready to compare code?
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-md mx-auto leading-relaxed">
                Upload files, paste code, or load a sample to get started with
                the most advanced diff checker
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <button
                  onClick={handleOpenFiles}
                  className="w-full sm:w-auto px-4 sm:px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <svg
                    className="w-5 h-5"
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
                  Open Files
                </button>
                <button
                  onClick={handleLoadSample}
                  className="w-full sm:w-auto px-4 sm:px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Load Sample
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Action Toolbar with mobile responsiveness */}
      <ActionToolbar
        onCompare={handleCompare}
        onClearAll={handleClearAll}
        onExport={() => setShowExportModal(true)}
        onOpenFiles={handleOpenFiles}
        onToggleTheme={handleToggleTheme}
        onShowThemeSelector={() => setShowThemeSelector(true)}
        hasContent={hasContent}
        hasDiff={!!diffResult}
        isLoading={isLoading}
      />

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal
          diffResult={diffResult}
          originalCode={originalCode}
          modifiedCode={modifiedCode}
          settings={settings}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {/* Theme Selector Modal */}
      <ThemeSelector
        isOpen={showThemeSelector}
        onClose={() => setShowThemeSelector(false)}
      />

      {/* Professional Developer Tools Features Section */}
      <FeaturesSection />
    </div>
  );
}
