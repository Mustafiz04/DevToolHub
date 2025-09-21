"use client";

import { useState, useCallback, useRef } from "react";
import { Base64Utils } from "@/lib/base64";
import { FileUtils } from "@/lib/file-utils";
import { ClipboardUtils } from "@/lib/clipboard";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import ImagePreview from "./ImagePreview";

export default function FileEncoder() {
  const [file, setFile] = useState<File | null>(null);
  const [fileData, setFileData] = useState<any>(null);
  const [base64Result, setBase64Result] = useState("");
  const [decodeInput, setDecodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (selectedFile: File) => {
    setLoading(true);
    setError("");

    // Validate file
    const validation = FileUtils.validateFile(selectedFile);
    if (!validation.valid) {
      setError(validation.error!);
      setLoading(false);
      return;
    }

    try {
      // Process file data
      const processedData = await FileUtils.processFile(selectedFile);
      setFileData(processedData);

      // Encode to Base64
      const result = await Base64Utils.encodeFile(selectedFile);
      if (result.success) {
        setBase64Result(result.data);
      } else {
        setError(result.error!);
      }
    } catch (err) {
      setError("Failed to process file");
    }

    setLoading(false);
  }, []);

  const handleFileSelect = useCallback(
    (selectedFile: File) => {
      setFile(selectedFile);
      setError(""); // Clear any previous errors
      processFile(selectedFile);
    },
    [processFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);

      const droppedFiles = Array.from(e.dataTransfer.files);
      if (droppedFiles.length > 0) {
        handleFileSelect(droppedFiles[0]);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const downloadBase64 = useCallback(() => {
    if (base64Result && file) {
      const blob = new Blob([base64Result], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${file.name}.base64.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }, [base64Result, file]);

  const handleCopyBase64 = useCallback(async () => {
    if (base64Result) {
      const result = await ClipboardUtils.copy(base64Result);
      setCopyMessage(result.message);
      setTimeout(() => setCopyMessage(""), 2000);
    }
  }, [base64Result]);

  const handleDecodeAndDownload = useCallback(() => {
    if (decodeInput.trim()) {
      try {
        // Try to decode as binary data (for images/files)
        const binaryString = atob(decodeInput.trim());
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }

        // Try to detect file type from Base64 header
        let mimeType = "application/octet-stream";
        let extension = "bin";

        if (decodeInput.startsWith("iVBORw0KGgo")) {
          mimeType = "image/png";
          extension = "png";
        } else if (decodeInput.startsWith("/9j/")) {
          mimeType = "image/jpeg";
          extension = "jpg";
        } else if (decodeInput.startsWith("R0lGOD")) {
          mimeType = "image/gif";
          extension = "gif";
        } else if (decodeInput.startsWith("UEsDB")) {
          mimeType = "application/zip";
          extension = "zip";
        } else {
          // Try as text
          const textResult = Base64Utils.decode(decodeInput);
          if (textResult.success) {
            const blob = new Blob([textResult.data], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "decoded-text.txt";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            return;
          }
        }

        const blob = new Blob([bytes], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `decoded-file.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (err) {
        setError("Invalid Base64 string or failed to decode");
      }
    }
  }, [decodeInput]);

  const clearAll = useCallback(() => {
    setFile(null);
    setFileData(null);
    setBase64Result("");
    setDecodeInput("");
    setError("");
    setCopyMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardContent className="p-6">
        {/* Clear Button */}
        <div className="flex justify-end mb-4">
          <Button variant="outline" size="sm" onClick={clearAll}>
            Clear
          </Button>
        </div>

        {/* File Upload Area */}
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-xl p-16 text-center transition-all duration-300 mb-6 ${
              dragOver
                ? "border-blue-400 bg-blue-50 dark:bg-blue-900/20 scale-[1.02] shadow-lg"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
            } ${error ? "border-red-300 bg-red-50 dark:bg-red-900/20" : ""}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            {loading ? (
              <div className="space-y-4">
                <div className="animate-spin rounded-full h-16 w-16 border-b-3 border-blue-600 mx-auto"></div>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Processing file...
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-8xl text-gray-300 dark:text-gray-600">
                  📁
                </div>
                <div className="space-y-3">
                  <p className="text-2xl font-medium text-gray-900 dark:text-white">
                    Drag and drop a file here, or click to select
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    Max file size: 10MB
                  </p>
                </div>
                <Button
                  variant="primary"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-8 py-3 text-lg"
                >
                  Choose File
                </Button>
              </div>
            )}

            {error && !file && (
              <div className="mt-6 text-red-600 dark:text-red-400 text-sm font-medium">
                ❌ {error}
              </div>
            )}
          </div>
        ) : (
          /* File Info */
          <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-800 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">
                    {file.type.startsWith("image/") ? "🖼️" : "📄"}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-red-900 dark:text-red-100 text-lg">
                    {file.name}
                  </p>
                  <p className="text-red-700 dark:text-red-300">
                    {FileUtils.formatFileSize(file.size)} • {file.type}
                  </p>
                </div>
              </div>
              {error && (
                <div className="text-red-600 dark:text-red-400 text-sm font-medium">
                  ❌ {error}
                </div>
              )}
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0];
            if (selectedFile) {
              handleFileSelect(selectedFile);
            }
          }}
        />

        {/* Preview Section */}
        {fileData?.preview && (
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Preview:
            </h3>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
              {file?.type.startsWith("image/") ? (
                <ImagePreview
                  imageUrl={fileData.preview}
                  fileName={file.name}
                />
              ) : (
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                  <pre className="text-sm font-mono text-gray-800 dark:text-gray-200 overflow-x-auto max-h-48">
                    {fileData.preview}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Base64 Result Section */}
        {base64Result && (
          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-purple-900 dark:text-purple-100">
                  Base64 Result:
                </h3>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={handleCopyBase64}>
                    📋 Copy Base64
                  </Button>
                  <Button variant="primary" onClick={downloadBase64}>
                    💾 Download as .txt
                  </Button>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 border border-purple-200 dark:border-purple-700 rounded-lg p-4 max-h-40 overflow-y-auto">
                <code className="text-sm font-mono text-gray-800 dark:text-gray-200 break-all leading-relaxed">
                  {base64Result.substring(0, 1000)}
                  {base64Result.length > 1000 && (
                    <span className="text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded ml-2">
                      ... +{(base64Result.length - 1000).toLocaleString()} more
                      characters
                    </span>
                  )}
                </code>
              </div>
            </div>
          </div>
        )}

        {/* Decode Section */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
          <h3 className="text-2xl font-semibold text-orange-900 dark:text-orange-100 mb-4">
            Or paste Base64 to decode:
          </h3>
          <div className="space-y-4">
            <textarea
              value={decodeInput}
              onChange={(e) => setDecodeInput(e.target.value)}
              placeholder="Paste Base64 string here..."
              className="w-full h-40 p-4 border border-orange-300 dark:border-orange-700 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-800 dark:text-white font-mono text-sm leading-relaxed"
            />
            <div className="flex justify-end">
              <Button
                variant="primary"
                onClick={handleDecodeAndDownload}
                disabled={!decodeInput.trim()}
                className="px-6 py-2"
              >
                🔄 Decode & Download
              </Button>
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {copyMessage && (
          <div className="mt-6 text-center">
            <div className="inline-block text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-lg px-4 py-2 font-medium">
              ✅ {copyMessage}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
