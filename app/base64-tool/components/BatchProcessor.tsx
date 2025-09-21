"use client";

import { useState, useCallback, useRef } from "react";
import { BatchProcessor as BatchProcessorClass } from "@/lib/batch-processor";
import { BatchItem, BatchProgress } from "@/types";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FileUtils } from "@/lib/file-utils";
import { ClipboardUtils } from "@/lib/clipboard";

export default function BatchProcessor() {
  const [items, setItems] = useState<BatchItem[]>([]);
  const [progress, setProgress] = useState<BatchProgress | null>(null);
  const [processing, setProcessing] = useState(false);
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [results, setResults] = useState<BatchItem[]>([]);
  const [copyMessages, setCopyMessages] = useState<{ [key: string]: string }>(
    {}
  );
  const [downloadingZip, setDownloadingZip] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const batchProcessor = useRef<BatchProcessorClass>();

  const maxItems = 50;

  // Initialize batch processor
  const initProcessor = useCallback(() => {
    if (!batchProcessor.current) {
      batchProcessor.current = new BatchProcessorClass((progress) => {
        setProgress(progress);
      });
    }
  }, []);

  const addTextItem = useCallback(() => {
    if (items.length >= maxItems) {
      alert(`Maximum ${maxItems} items allowed`);
      return;
    }

    initProcessor();
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const newItem: BatchItem = {
      id,
      type: "text",
      input: "",
      status: "pending",
    };

    setItems((prev) => [...prev, newItem]);
    batchProcessor.current!.addText("");
  }, [items.length, maxItems, initProcessor]);

  const addFileItems = useCallback(
    (files: FileList) => {
      if (items.length + files.length > maxItems) {
        alert(
          `Cannot add ${files.length} files. Maximum ${maxItems} items allowed.`
        );
        return;
      }

      initProcessor();
      const newItems: BatchItem[] = [];

      Array.from(files).forEach((file) => {
        const id =
          Date.now().toString() + Math.random().toString(36).substr(2, 9);
        const newItem: BatchItem = {
          id,
          type: "file",
          input: file,
          status: "pending",
        };
        newItems.push(newItem);
        batchProcessor.current!.addFile(file);
      });

      setItems((prev) => [...prev, ...newItems]);
    },
    [items.length, maxItems, initProcessor]
  );

  const updateTextItem = useCallback((id: string, text: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, input: text } : item))
    );
  }, []);

  const processAllItems = useCallback(async () => {
    if (!batchProcessor.current || items.length === 0) return;
    if (
      items.some(
        (item) => item.type === "text" && !(item.input as string).trim()
      )
    ) {
      alert("Please fill in all text fields before processing.");
      return;
    }

    setProcessing(true);
    setResults([]);

    try {
      // Update the batch processor with current text values
      batchProcessor.current.clear();
      items.forEach((item) => {
        if (item.type === "text") {
          batchProcessor.current!.addText(item.input as string);
        } else {
          batchProcessor.current!.addFile(item.input as File);
        }
      });

      const processedResults = await batchProcessor.current.processAll(
        mode === "encode"
      );
      setResults(processedResults);

      // Update items with results
      setItems((prev) =>
        prev.map((item, index) => ({
          ...item,
          ...processedResults[index],
        }))
      );
    } catch (error) {
      console.error("Batch processing failed:", error);
    }

    setProcessing(false);
    setProgress(null);
  }, [items, mode]);

  const clearAllItems = useCallback(() => {
    if (batchProcessor.current) {
      batchProcessor.current.clear();
    }
    setItems([]);
    setResults([]);
    setProgress(null);
    setCopyMessages({});
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setResults((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleCopyResult = useCallback(
    async (itemId: string, content: string) => {
      const result = await ClipboardUtils.copy(content);
      setCopyMessages((prev) => ({ ...prev, [itemId]: result.message }));
      setTimeout(() => {
        setCopyMessages((prev) => {
          const updated = { ...prev };
          delete updated[itemId];
          return updated;
        });
      }, 2000);
    },
    []
  );

  const handleDownloadResult = useCallback((item: BatchItem) => {
    if (!item.output) return;

    if (batchProcessor.current) {
      batchProcessor.current.exportSingleResult(item);
    }
  }, []);

  const handleDownloadAllAsZip = useCallback(async () => {
    const completedItems = results.filter(
      (item) => item.status === "completed" && item.output
    );
    if (completedItems.length === 0) {
      alert("No completed items to download");
      return;
    }

    setDownloadingZip(true);

    try {
      if (batchProcessor.current) {
        await batchProcessor.current.exportResults();
      }
    } catch (error) {
      console.error("Failed to create ZIP download:", error);
      alert(
        "Failed to create ZIP file. Please try downloading individual files."
      );
    } finally {
      setDownloadingZip(false);
    }
  }, [results]);

  const handleCopyAll = useCallback(async () => {
    const completedItems = results.filter(
      (item) => item.status === "completed" && item.output
    );
    if (completedItems.length === 0) return;

    const allResults = completedItems
      .map((item, index) => {
        const header =
          item.type === "file"
            ? `=== ${(item.input as File).name} ===`
            : `=== Text Item ${index + 1} ===`;
        return `${header}\n${item.output}`;
      })
      .join("\n\n");

    const result = await ClipboardUtils.copy(allResults);
    setCopyMessages((prev) => ({ ...prev, all: result.message }));
    setTimeout(() => {
      setCopyMessages((prev) => {
        const updated = { ...prev };
        delete updated["all"];
        return updated;
      });
    }, 2000);
  }, [results]);

  const completedResults = results.filter(
    (item) => item.status === "completed"
  );

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardContent className="p-6">
        {/* Mode Selection */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <Button
            variant={mode === "encode" ? "primary" : "outline"}
            size="sm"
            onClick={() => setMode("encode")}
          >
            Encode Mode
          </Button>
          <Button
            variant={mode === "decode" ? "primary" : "outline"}
            size="sm"
            onClick={() => setMode("decode")}
          >
            Decode Mode
          </Button>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={addTextItem}
            disabled={items.length >= maxItems}
          >
            Add Text
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={items.length >= maxItems}
          >
            Add Files
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={clearAllItems}
            disabled={processing}
          >
            Clear All
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={processAllItems}
            disabled={items.length === 0 || processing}
          >
            Process All
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) {
              addFileItems(e.target.files);
            }
          }}
        />

        {/* Items Counter */}
        <div className="bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800 rounded-lg p-3 mb-6">
          <p className="text-pink-800 dark:text-pink-200 font-medium">
            Items: {items.length} / {maxItems}
          </p>
        </div>

        {/* Progress Bar */}
        {progress && (
          <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex justify-between text-sm text-blue-700 dark:text-blue-300 mb-2">
              <span>Processing...</span>
              <span>
                {progress.completed} / {progress.total}
              </span>
            </div>
            <div className="w-full bg-blue-200 dark:bg-blue-700 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${(progress.completed / progress.total) * 100}%`,
                }}
              />
            </div>
            {progress.errors > 0 && (
              <div className="text-red-600 dark:text-red-400 text-sm mt-2">
                {progress.errors} error(s) occurred
              </div>
            )}
          </div>
        )}

        {/* Items List */}
        <div className="space-y-4 mb-6">
          {items.length === 0 ? (
            <div className="text-center py-16 text-gray-500 dark:text-gray-400">
              <div className="text-5xl mb-4">📋</div>
              <p className="text-lg mb-2">No items added yet</p>
              <p className="text-sm">
                Click "Add Text" or "Add Files" to get started with batch
                processing
              </p>
            </div>
          ) : (
            items.map((item, index) => (
              <Card key={item.id} className="border-2">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {item.type === "text"
                          ? "Text Item"
                          : (item.input as File).name}
                      </span>
                      <span className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                        Type: {item.type === "text" ? "Text input" : "File"}
                        {item.type === "file" && (
                          <>
                            {" • Size: "}
                            {FileUtils.formatFileSize(
                              (item.input as File).size
                            )}
                            {" • Format: "}
                            {(item.input as File).type}
                          </>
                        )}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      disabled={processing}
                    >
                      Remove
                    </Button>
                  </div>

                  {item.type === "text" ? (
                    <div className="relative">
                      <textarea
                        value={item.input as string}
                        onChange={(e) =>
                          updateTextItem(item.id, e.target.value)
                        }
                        placeholder="Hello,..."
                        className="w-full h-24 p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        disabled={processing}
                      />
                      <div className="absolute bottom-2 right-2 flex gap-1">
                        <button
                          className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-300 hover:bg-teal-200 dark:hover:bg-teal-700 transition-colors"
                          onClick={() => {
                            /* Add validation */
                          }}
                        >
                          ✓
                        </button>
                        <button
                          className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
                          onClick={() =>
                            handleCopyResult(item.id, item.input as string)
                          }
                        >
                          📋
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>
                        <strong>File:</strong> {(item.input as File).name}
                      </p>
                      <p>
                        <strong>Size:</strong>{" "}
                        {FileUtils.formatFileSize((item.input as File).size)}
                      </p>
                      <p>
                        <strong>Type:</strong> {(item.input as File).type}
                      </p>
                    </div>
                  )}

                  {/* Processing Status */}
                  {item.status !== "pending" && (
                    <div className="mt-3">
                      {item.status === "completed" ? (
                        <div className="text-green-600 dark:text-green-400 text-sm font-medium">
                          ✅ Completed
                        </div>
                      ) : item.status === "error" ? (
                        <div className="text-red-600 dark:text-red-400 text-sm font-medium">
                          ❌ Error: {item.error}
                        </div>
                      ) : (
                        <div className="text-blue-600 dark:text-blue-400 text-sm font-medium">
                          ⏳ Processing...
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Results Section */}
        {completedResults.length > 0 && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100">
                Results:
              </h3>
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleDownloadAllAsZip}
                  disabled={downloadingZip}
                >
                  {downloadingZip ? "Creating ZIP..." : "Download All as ZIP"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleCopyAll}>
                  Copy All
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {completedResults.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 rounded-lg border p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-800 flex items-center justify-center">
                      <span className="text-green-600 dark:text-green-300 text-sm">
                        ✓
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {item.type === "file"
                          ? (item.input as File).name + ".txt"
                          : `text_${item.id.slice(-6)}.txt`}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.output
                          ? FileUtils.formatFileSize(
                              new Blob([item.output]).size
                            )
                          : "0 Bytes"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        item.output && handleCopyResult(item.id, item.output)
                      }
                    >
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadResult(item)}
                    >
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Copy Messages */}
            {Object.entries(copyMessages).map(([id, message]) => (
              <div
                key={id}
                className="mt-3 text-center text-green-600 dark:text-green-400 text-sm"
              >
                {message}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
