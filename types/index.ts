// types/index.ts

export interface DiffSettings {
  language: string;
  viewMode: "side-by-side" | "unified" | "inline";
  algorithm: "myers" | "character" | "word";
  ignoreWhitespace: boolean;
  ignoreCase: boolean;
  theme: string;
}

export interface DiffLine {
  type: "added" | "removed" | "unchanged" | "modified";
  originalLine?: string;
  modifiedLine?: string;
  originalLineNumber?: number;
  modifiedLineNumber?: number;
  content: string;
}

export interface DiffResult {
  differences: DiffLine[];
  stats: {
    added: number;
    removed: number;
    modified: number;
    unchanged: number;
  };
}

export interface ExportOptions {
  format: "html" | "pdf" | "text" | "markdown";
  includeStats: boolean;
  includeMetadata: boolean;
}

export interface Language {
  name: string;
  value: string;
  extension: string;
}

export interface ViewMode {
  name: string;
  value: "side-by-side" | "unified" | "inline";
  description: string;
}

export interface DiffAlgorithm {
  name: string;
  value: "myers" | "character" | "word";
  description: string;
}

export interface Theme {
  name: string;
  value: string;
  mode: "light" | "dark";
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
  };
}

export type ThemeMode = "light" | "dark" | "system";

export interface KeyboardShortcut {
  key: string;
  macKey?: string;
  windowsKey?: string;
  action: string;
  description: string;
  category: string;
}


// base64 encoder
export interface Base64Result {
  success: boolean;
  data: string;
  error?: string;
}

export interface FileData {
  name: string;
  type: string;
  size: number;
  content: string;
  preview?: string;
}

export interface BatchItem {
  id: string;
  type: 'text' | 'file';
  input: string | File;
  output?: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  error?: string;
}

export interface BatchProgress {
  total: number;
  completed: number;
  errors: number;
}

export interface ClipboardResult {
  success: boolean;
  message: string;
}

export interface FileProcessingOptions {
  maxSize: number;
  allowedTypes: string[];
}

export interface JsonFormatOptions {
  indent: number;
  sortKeys: boolean;
  compress: boolean;
}

export interface JsonValidationResult {
  valid: boolean;
  error?: string;
  formatted?: string;
}