"use client";

import { useState } from "react";
import { showToast } from "@/lib/utils";

interface ExportPanelProps {
  onExport: (format: string, options: any) => Promise<void>;
  qrInstance: any;
}

export default function ExportPanel({
  onExport,
  qrInstance,
}: ExportPanelProps) {
  const [format, setFormat] = useState("png");
  const [size, setSize] = useState(800);
  const [isExporting, setIsExporting] = useState(false);

  const formats = [
    { id: "png", name: "PNG", desc: "Best for web", icon: "🖼️" },
    { id: "jpg", name: "JPG", desc: "Compressed", icon: "📷" },
    { id: "svg", name: "SVG", desc: "Vector format", icon: "📐" },
    { id: "pdf", name: "PDF", desc: "Print ready", icon: "📄" },
  ];

  const sizes = [
    { value: 400, label: "Small (400px)" },
    { value: 800, label: "Medium (800px)" },
    { value: 1200, label: "Large (1200px)" },
    { value: 2000, label: "Extra Large (2000px)" },
  ];

  const templates = [
    { name: "Business Card", colors: { fg: "#1f2937", bg: "#ffffff" }, frame: "simple" },
    { name: "Social Media", colors: { fg: "#3b82f6", bg: "#ffffff" }, frame: "rounded" },
    { name: "Dark Theme", colors: { fg: "#ffffff", bg: "#1f2937" }, frame: "thick" },
    { name: "Gradient", colors: { fg: "#ffffff", bg: "#8b5cf6" }, frame: "gradient" },
  ];

  const handleExport = async () => {
    if (!qrInstance) {
      showToast("Please generate a QR code first", "error");
      return;
    }

    try {
      setIsExporting(true);
      await onExport(format, { size });
      showToast("QR code exported successfully!", "success");
    } catch (error) {
      console.error("Export error:", error);
      showToast("Export failed. Please try again.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const handleTemplate = (template: any) => {
    showToast(`Applied ${template.name} template!`, "success");
    // This would update the customization in the parent component
    // For now, just show a success message
  };

  const handleHistory = () => {
    showToast("History feature - showing recent QR codes", "info");
    // This would open a history modal
  };

  const handleBulkGenerate = () => {
    showToast("Bulk generation - create multiple QR codes at once", "info");
    // This would open a bulk generation modal
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Export QR Code</h3>
        <p className="text-xs text-gray-600 dark:text-gray-300">
          Download in various formats
        </p>
      </div>

      {/* Format Selection */}
      <div>
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
          Export Format
        </label>
        <div className="grid grid-cols-2 gap-1">
          {formats.map((fmt) => (
            <button
              key={fmt.id}
              onClick={() => setFormat(fmt.id)}
              className={`
                p-2 rounded border text-center transition-all hover:shadow-sm
                ${
                  format === fmt.id
                    ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-sm"
                    : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }
              `}
            >
              <div className="text-sm mb-1">{fmt.icon}</div>
              <div className="font-semibold text-xs">{fmt.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Export Size
        </label>
        <select
          value={size}
          onChange={(e) => setSize(parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          {sizes.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Export Button */}
      <button
        onClick={handleExport}
        disabled={isExporting || !qrInstance}
        className={`
          w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors flex items-center justify-center space-x-2
          ${
            isExporting || !qrInstance
              ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
              : "bg-primary-600 hover:bg-primary-700 active:bg-primary-800"
          }
        `}
      >
        {isExporting ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
            <span>Exporting...</span>
          </>
        ) : (
          <>
            <span>📥</span>
            <span>Download {format.toUpperCase()}</span>
          </>
        )}
      </button>

      {/* Templates Section */}
      {/* <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Quick Templates</h4>
        <div className="grid grid-cols-2 gap-2">
          {templates.map((template, index) => (
            <button
              key={index}
              onClick={() => handleTemplate(template)}
              className="p-3 text-sm rounded-lg border border-gray-200 dark:border-gray-600 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors text-left"
            >
              <div className="font-medium text-gray-900 dark:text-white">{template.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {template.colors.fg} / {template.colors.bg}
              </div>
            </button>
          ))}
        </div>
      </div> */}

      {/* Quick Actions */}
      {/* <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Quick Actions</h4>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleHistory}
            className="px-3 py-2 text-sm bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors flex items-center space-x-2"
          >
            <span>📚</span>
            <span>History</span>
          </button>

          <button
            onClick={handleBulkGenerate}
            className="px-3 py-2 text-sm bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-900/30 transition-colors flex items-center space-x-2"
          >
            <span>📦</span>
            <span>Bulk Generate</span>
          </button>
        </div>

        <button
          onClick={() => showToast("Share feature coming soon!", "info")}
          className="w-full px-3 py-2 text-sm bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/30 transition-colors flex items-center justify-center space-x-2"
        >
          <span>🔗</span>
          <span>Share QR Code</span>
        </button>
      </div> */}
    </div>
  );
}