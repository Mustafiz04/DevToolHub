"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import type { DiffResult, DiffSettings, ExportOptions } from "@/types";

interface ExportModalProps {
  diffResult: DiffResult | null;
  originalCode: string;
  modifiedCode: string;
  settings: DiffSettings;
  onClose: () => void;
}

export function ExportModal({
  diffResult,
  originalCode,
  modifiedCode,
  settings,
  onClose,
}: ExportModalProps) {
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "html",
    includeStats: true,
    includeMetadata: true,
  });

  const formatOptions = [
    { value: "html", label: "HTML" },
    { value: "pdf", label: "PDF" },
    { value: "text", label: "Plain Text" },
    { value: "markdown", label: "Markdown" },
  ];

  const handleExport = () => {
    if (!diffResult) return;

    switch (exportOptions.format) {
      case "html":
        exportAsHTML();
        break;
      case "text":
        exportAsText();
        break;
      case "markdown":
        exportAsMarkdown();
        break;
      default:
        alert("Export format not yet implemented");
    }
  };

  const exportAsHTML = () => {
    const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Code Diff - ${new Date().toLocaleDateString()}</title>
    <style>
        body { font-family: monospace; margin: 20px; }
        .header { margin-bottom: 20px; }
        .stats { background: #f5f5f5; padding: 10px; margin-bottom: 20px; }
        .diff { border: 1px solid #ddd; }
        .line { padding: 4px 8px; }
        .added { background: #d4edda; }
        .removed { background: #f8d7da; }
        .modified { background: #fff3cd; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Code Diff Comparison</h1>
        ${
          exportOptions.includeMetadata
            ? `
        <p>Generated on: ${new Date().toLocaleString()}</p>
        <p>Language: ${settings.language}</p>
        <p>Algorithm: ${settings.algorithm}</p>
        `
            : ""
        }
    </div>
    ${
      exportOptions.includeStats
        ? `
    <div class="stats">
        <strong>Statistics:</strong><br>
        Added: ${diffResult!.stats.added} lines<br>
        Removed: ${diffResult!.stats.removed} lines<br>
        Modified: ${diffResult!.stats.modified} lines<br>
        Unchanged: ${diffResult!.stats.unchanged} lines
    </div>
    `
        : ""
    }
    <div class="diff">
        ${diffResult!.differences
          .map(
            (line) => `
        <div class="line ${line.type}">
            ${
              line.type === "added"
                ? "+"
                : line.type === "removed"
                ? "-"
                : line.type === "modified"
                ? "~"
                : " "
            } ${line.content}
        </div>
        `
          )
          .join("")}
    </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-diff-${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onClose();
  };

  const exportAsText = () => {
    const text = `Code Diff Comparison
Generated on: ${new Date().toLocaleString()}

${
  exportOptions.includeStats
    ? `Statistics:
- Added: ${diffResult!.stats.added} lines
- Removed: ${diffResult!.stats.removed} lines
- Modified: ${diffResult!.stats.modified} lines
- Unchanged: ${diffResult!.stats.unchanged} lines

`
    : ""
}Differences:
${diffResult!.differences
  .map(
    (line) =>
      `${
        line.type === "added"
          ? "+"
          : line.type === "removed"
          ? "-"
          : line.type === "modified"
          ? "~"
          : " "
      } ${line.content}`
  )
  .join("\n")}`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-diff-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onClose();
  };

  const exportAsMarkdown = () => {
    const markdown = `# Code Diff Comparison

Generated on: ${new Date().toLocaleString()}

${
  exportOptions.includeStats
    ? `## Statistics
- **Added:** ${diffResult!.stats.added} lines
- **Removed:** ${diffResult!.stats.removed} lines
- **Modified:** ${diffResult!.stats.modified} lines
- **Unchanged:** ${diffResult!.stats.unchanged} lines

`
    : ""
}## Differences

\`\`\`diff
${diffResult!.differences
  .map(
    (line) =>
      `${
        line.type === "added"
          ? "+"
          : line.type === "removed"
          ? "-"
          : line.type === "modified"
          ? "~"
          : " "
      } ${line.content}`
  )
  .join("\n")}
\`\`\``;

    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-diff-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md w-full m-4">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Export Diff
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Format
              </label>
              <Select
                value={exportOptions.format}
                onChange={(value) =>
                  setExportOptions((prev) => ({
                    ...prev,
                    format: value as any,
                  }))
                }
                options={formatOptions}
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={exportOptions.includeStats}
                  onChange={(e) =>
                    setExportOptions((prev) => ({
                      ...prev,
                      includeStats: e.target.checked,
                    }))
                  }
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  Include statistics
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={exportOptions.includeMetadata}
                  onChange={(e) =>
                    setExportOptions((prev) => ({
                      ...prev,
                      includeMetadata: e.target.checked,
                    }))
                  }
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                  Include metadata
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button onClick={onClose} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleExport} disabled={!diffResult}>
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
