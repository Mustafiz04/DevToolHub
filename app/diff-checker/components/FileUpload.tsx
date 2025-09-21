"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";

interface FileUploadProps {
  onFileUpload: (files: { original?: File; modified?: File }) => void;
}

export function FileUpload({ onFileUpload }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length === 1) {
        onFileUpload({ original: files[0] });
      } else if (files.length >= 2) {
        onFileUpload({ original: files[0], modified: files[1] });
      }
    },
    [onFileUpload]
  );

  const handleFileSelect = (type: "original" | "modified") => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept =
      ".js,.ts,.py,.java,.cpp,.cs,.php,.rb,.go,.rs,.html,.css,.json,.xml,.sql,.yml,.yaml,.md,.txt";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        onFileUpload({ [type]: file });
      }
    };
    input.click();
  };

  return (
    <div className="mb-6">
      {/* Drag & Drop Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? "border-blue-400 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600"
            : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="text-4xl mb-4">📁</div>
        <div className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          Drag & Drop Files Here
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Drop 1-2 code files to compare, or click to select files manually
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button
            onClick={() => handleFileSelect("original")}
            variant="outline"
          >
            Select Original File
          </Button>
          <Button
            onClick={() => handleFileSelect("modified")}
            variant="outline"
          >
            Select Modified File
          </Button>
        </div>

        <div className="mt-4 text-xs text-gray-400 dark:text-gray-500">
          Supported: .js, .ts, .py, .java, .cpp, .cs, .php, .rb, .go, .rs,
          .html, .css, .json, .xml, .sql, .yml, .md, .txt
        </div>
      </div>
    </div>
  );
}
