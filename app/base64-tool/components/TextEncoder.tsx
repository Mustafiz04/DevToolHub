"use client";

import { useState, useCallback, useEffect } from "react";
import { Base64Utils } from "@/lib/base64";
import { ClipboardUtils } from "@/lib/clipboard";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function TextEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  // Real-time conversion with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!input.trim()) {
        setOutput("");
        setError("");
        return;
      }

      const result =
        mode === "encode"
          ? Base64Utils.encode(input)
          : Base64Utils.decode(input);

      if (result.success) {
        setOutput(result.data);
        setError("");
      } else {
        setOutput("");
        setError(result.error || "Conversion failed");
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input, mode]);

  const handleCopy = useCallback(async (text: string) => {
    const result = await ClipboardUtils.copy(text);
    setCopyMessage(result.message);
    setTimeout(() => setCopyMessage(""), 2000);
  }, []);

  const handleClear = useCallback(() => {
    setInput("");
    setOutput("");
    setError("");
  }, []);

  const swapContent = useCallback(() => {
    if (output && !error) {
      setInput(output);
      setMode(mode === "encode" ? "decode" : "encode");
    }
  }, [output, error, mode]);

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardContent className="p-6">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-2">
            <Button
              variant={mode === "encode" ? "primary" : "outline"}
              size="sm"
              onClick={() => setMode("encode")}
            >
              Encode
            </Button>
            <Button
              variant={mode === "decode" ? "primary" : "outline"}
              size="sm"
              onClick={() => setMode("decode")}
            >
              Decode
            </Button>
          </div>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={swapContent}
              disabled={!output || !!error}
            >
              ↕ Swap
            </Button>
            <Button variant="outline" size="sm" onClick={handleClear}>
              Clear
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {mode === "encode" ? "Text to Encode" : "Base64 to Decode"}
              </label>
              <span className="text-xs text-gray-500">
                {input.length} characters
              </span>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === "encode"
                  ? "Enter text to encode..."
                  : "Enter Base64 string to decode..."
              }
              className="w-full h-40 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Output */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {mode === "encode" ? "Base64 Result" : "Decoded Text"}
              </label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(output)}
                disabled={!output}
              >
                📋 Copy
              </Button>
            </div>
            <div className="relative">
              <textarea
                value={output}
                readOnly
                placeholder={
                  mode === "encode"
                    ? "Base64 encoded result will appear here..."
                    : "Decoded text will appear here..."
                }
                className={`w-full h-40 p-3 border rounded-lg resize-none bg-gray-50 dark:bg-gray-800 ${
                  error
                    ? "border-red-300 dark:border-red-600"
                    : "border-gray-300 dark:border-gray-600"
                }`}
              />
              {error && (
                <div className="absolute top-2 right-2 text-red-500 text-xs bg-white dark:bg-gray-800 px-2 py-1 rounded">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Messages */}
        {copyMessage && (
          <div className="mt-4 text-center text-sm text-green-600 dark:text-green-400">
            {copyMessage}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
