// app/diff-checker/components/CodeEditor.tsx - FIXED VERSION

"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import {
  getLineNumbers,
  highlightSyntax,
} from "@/app/diff-checker/utils/syntaxHighlighter";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  placeholder: string;
  title: string;
}

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder,
  title,
}: CodeEditorProps) {
  const [lineNumbers, setLineNumbers] = useState<number[]>([1]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lines = value ? value.split("\n").length : 1;
    setLineNumbers(Array.from({ length: lines }, (_, i) => i + 1));
  }, [value]);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleClear = () => {
    onChange("");
    textareaRef.current?.focus();
  };

  const handleTab = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      const newValue = value.substring(0, start) + "  " + value.substring(end);
      onChange(newValue);

      // Set cursor position after the inserted spaces
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  const characterCount = value.length;
  const lineCount = value ? value.split("\n").length : 1;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-t-lg flex-shrink-0">
        <div className="flex items-center gap-3">
          <h3 className="font-medium text-gray-900 dark:text-white">{title}</h3>
          <span className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
            {language.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleClear}
            variant="ghost"
            size="sm"
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            title="Clear content (Ctrl+K)"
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Clear
          </Button>
        </div>
      </div>

      {/* Editor Area - FIXED HEIGHT with proper scrolling */}
      <div className="flex-1 relative code-editor flex overflow-hidden">
        {/* Line Numbers Column - Scrollable */}
        <div
          ref={lineNumbersRef}
          className="flex-shrink-0 bg-gray-50 dark:bg-gray-900 text-gray-400 dark:text-gray-500 text-right text-sm leading-6 border-r border-gray-200 dark:border-gray-700 select-none overflow-y-auto scrollbar-none"
          style={{
            width: "3.5rem",
            height: "100%",
          }}
          aria-hidden="true"
        >
          {/* {lineNumbers.map((num) => (
            <div
              key={num}
              className="px-2 py-0 h-6 flex items-center justify-end overflow-y-auto"
              style={{ lineHeight: "1.5rem" }}
            >
              {num}
            </div>
          ))} */}
        </div>

        {/* Code Textarea Area */}
        <div className="flex-1 relative overflow-hidden">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleTab}
            placeholder={placeholder}
            className="w-full h-full p-3 bg-transparent text-gray-900 dark:text-gray-100 text-sm font-mono leading-6 resize-none focus:outline-none focus:ring-0 border-0 overflow-y-auto"
            style={{
              lineHeight: "1.5rem",
              tabSize: 2,
              minHeight: "100%",
            }}
          />

          {/* Placeholder overlay when empty */}
          {!value && (
            <div className="absolute top-3 left-3 text-gray-400 dark:text-gray-500 text-sm font-mono pointer-events-none">
              {placeholder}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 rounded-b-lg flex-shrink-0">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-4">
            <span>{lineCount} lines</span>
            <span>{characterCount} characters</span>
            <span>{wordCount} words</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                Tab
              </kbd>
              <span>indent</span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                Ctrl
              </kbd>
              <span>+</span>
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                A
              </kbd>
              <span>select all</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
