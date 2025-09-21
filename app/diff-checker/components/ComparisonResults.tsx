// app/diff-checker/components/ComparisonResults.tsx

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ShareModal } from "@/components/ui/ShareModal";
import type { DiffResult, DiffSettings } from "@/types";

interface ComparisonResultsProps {
  diffResult: DiffResult | null;
  originalCode: string;
  modifiedCode: string;
  settings: DiffSettings;
  onCopy: () => void;
  onFullscreen: () => void;
}

export function ComparisonResults({
  diffResult,
  originalCode,
  modifiedCode,
  settings,
  onCopy,
  onFullscreen,
}: ComparisonResultsProps) {
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      // Create a formatted text version of the diff
      let diffText = `# Code Comparison Results\n\n`;

      if (diffResult) {
        diffText += `## Statistics\n`;
        diffText += `- Added: ${diffResult.stats.added} lines\n`;
        diffText += `- Removed: ${diffResult.stats.removed} lines\n`;
        diffText += `- Modified: ${diffResult.stats.modified} lines\n`;
        diffText += `- Unchanged: ${diffResult.stats.unchanged} lines\n\n`;

        diffText += `## Original Code\n\`\`\`${settings.language}\n${originalCode}\n\`\`\`\n\n`;
        diffText += `## Modified Code\n\`\`\`${settings.language}\n${modifiedCode}\n\`\`\`\n`;
      }

      await navigator.clipboard.writeText(diffText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onCopy();
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  if (!diffResult) {
    return null;
  }

  return (
    <>
      {/* Comparison Results Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 rounded-t-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Comparison Results
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Found{" "}
              {
                diffResult.differences.filter((d) => d.type !== "unchanged")
                  .length
              }{" "}
              differences
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              title="Copy comparison to clipboard"
            >
              {copied ? (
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Copied!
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
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Copy
                </>
              )}
            </Button>

            <Button
              onClick={() => setShowShareModal(true)}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              title="Share this comparison"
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
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              Share
            </Button>

            <Button
              onClick={onFullscreen}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              title="Enter fullscreen mode (F11)"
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
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
              Fullscreen
            </Button>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        diffData={{
          originalCode,
          modifiedCode,
          settings,
        }}
      />
    </>
  );
}
