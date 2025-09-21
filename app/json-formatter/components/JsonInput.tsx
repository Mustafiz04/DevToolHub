import { useEffect, useRef, useState } from "react";
import { JsonStats } from "@/types/json-formatter";
import { Card } from "@/components/ui/Card";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
  error: string | null;
  isValid: boolean;
  isLoading: boolean;
}

export function JsonInput({
  value,
  onChange,
  error,
  isValid,
  isLoading,
}: JsonInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [stats, setStats] = useState({ characters: 0, lines: 0, words: 0 });

  // Calculate stats
  useEffect(() => {
    const characters = value.length;
    const lines = value ? value.split("\n").length : 0;
    const words = value.trim() ? value.trim().split(/\s+/).length : 0;
    setStats({ characters, lines, words });
  }, [value]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey) {
        if (event.key === "Enter") {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent("formatJson"));
        } else if (event.shiftKey && event.key === "M") {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent("minifyJson"));
        } else if (event.shiftKey && event.key === "C") {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent("clearJson"));
        }
      }
    };

    const textarea = textareaRef.current;
    if (textarea) {
      textarea.addEventListener("keydown", handleKeyDown);
      return () => textarea.removeEventListener("keydown", handleKeyDown);
    }
  }, []);

  const getValidationStatus = () => {
    if (!value.trim())
      return { text: "Empty", color: "text-muted-foreground", bg: "bg-muted" };
    if (isValid)
      return {
        text: "Valid JSON",
        color: "text-green-600 dark:text-green-400",
        bg: "bg-green-500",
      };
    if (error)
      return {
        text: "Invalid JSON",
        color: "text-red-600 dark:text-red-400",
        bg: "bg-red-500",
      };
    return {
      text: "Checking...",
      color: "text-yellow-600 dark:text-yellow-400",
      bg: "bg-yellow-500",
    };
  };

  const status = getValidationStatus();

  return (
    <Card className="p-0 overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">JSON Input</h2>
          {isLoading && <LoadingSpinner size="sm" />}
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-muted-foreground">
            {stats.characters} chars • {stats.lines} lines
          </span>
          <div className={`flex items-center gap-2 ${status.color}`}>
            <span className={`w-2 h-2 rounded-full ${status.bg}`} />
            {status.text}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="relative flex-1 min-h-0">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Paste your JSON here or use a sample template...

Example:
{
  "name": "John Doe",
  "age": 30,
  "city": "New York"
}`}
          className={`w-full h-full p-4 font-mono text-sm resize-none bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none transition-all duration-300 ${
            error
              ? "bg-red-50/50 dark:bg-red-950/20"
              : isValid && value
              ? "bg-green-50/50 dark:bg-green-950/20"
              : ""
          }`}
          style={{
            height: error ? "calc(100% - 1px)" : "100%",
          }}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />

        {/* Line numbers could be added here in the future */}
        <div className="absolute top-4 right-4 text-xs text-muted-foreground bg-background/80 backdrop-blur-sm rounded px-2 py-1">
          Line{" "}
          {
            value
              .substring(0, textareaRef.current?.selectionStart || 0)
              .split("\n").length
          }
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border-t border-red-200 dark:border-red-800 flex-shrink-0 transition-all duration-300">
          <div className="flex items-start gap-3">
            <span className="text-red-500 text-xl flex-shrink-0 mt-0.5">
              ⚠️
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-red-800 dark:text-red-400 mb-1">
                JSON Validation Error
              </p>
              <p className="text-sm text-red-700 dark:text-red-300 font-mono break-words">
                {error}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
