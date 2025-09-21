// app/diff-checker/utils/syntaxHighlighter.ts

export interface LanguageDefinition {
  name: string;
  value: string;
  extension: string;
}

export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  { name: "Auto Detect", value: "auto", extension: "" },
  { name: "JavaScript", value: "javascript", extension: "js" },
  { name: "TypeScript", value: "typescript", extension: "ts" },
  { name: "Python", value: "python", extension: "py" },
  { name: "Java", value: "java", extension: "java" },
  { name: "C++", value: "cpp", extension: "cpp" },
  { name: "C#", value: "csharp", extension: "cs" },
  { name: "PHP", value: "php", extension: "php" },
  { name: "Ruby", value: "ruby", extension: "rb" },
  { name: "Go", value: "go", extension: "go" },
  { name: "Rust", value: "rust", extension: "rs" },
  { name: "HTML", value: "html", extension: "html" },
  { name: "CSS", value: "css", extension: "css" },
  { name: "JSON", value: "json", extension: "json" },
  { name: "XML", value: "xml", extension: "xml" },
  { name: "SQL", value: "sql", extension: "sql" },
  { name: "YAML", value: "yaml", extension: "yml" },
  { name: "Markdown", value: "markdown", extension: "md" },
  { name: "Plain Text", value: "plaintext", extension: "txt" },
];

export function detectLanguage(content: string, filename?: string): string {
  if (filename) {
    const extension = filename.split(".").pop()?.toLowerCase();
    const language = SUPPORTED_LANGUAGES.find(
      (lang) => lang.extension === extension
    );
    if (language && language.value !== "auto") {
      return language.value;
    }
  }

  // Simple content-based detection
  const contentLower = content.toLowerCase();

  if (contentLower.includes("function") && contentLower.includes("{")) {
    if (contentLower.includes("const") || contentLower.includes("let")) {
      return "javascript";
    }
  }

  if (contentLower.includes("def ") && contentLower.includes(":")) {
    return "python";
  }

  if (
    contentLower.includes("public class") ||
    contentLower.includes("import java")
  ) {
    return "java";
  }

  if (
    contentLower.includes("<html") ||
    contentLower.includes("<!doctype html")
  ) {
    return "html";
  }

  if (contentLower.includes("{") && contentLower.includes('"')) {
    try {
      JSON.parse(content);
      return "json";
    } catch {
      // Not valid JSON
    }
  }

  return "plaintext";
}

export function getLanguageDisplayName(languageValue: string): string {
  const language = SUPPORTED_LANGUAGES.find(
    (lang) => lang.value === languageValue
  );
  return language?.name || "Unknown";
}

export function highlightSyntax(code: string, language: string): string {
  // Basic syntax highlighting implementation
  // In a real implementation, you might use a library like Prism.js or highlight.js

  if (language === "javascript" || language === "typescript") {
    return code
      .replace(
        /\b(function|const|let|var|if|else|for|while|return|import|export|class|extends)\b/g,
        '<span class="text-purple-600 dark:text-purple-400 font-semibold">$1</span>'
      )
      .replace(
        /(\/\/.*$)/gm,
        '<span class="text-gray-500 dark:text-gray-400 italic">$1</span>'
      )
      .replace(
        /('[^']*'|"[^"]*")/g,
        '<span class="text-green-600 dark:text-green-400">$1</span>'
      );
  }

  if (language === "python") {
    return code
      .replace(
        /\b(def|class|if|elif|else|for|while|return|import|from|try|except|with|as)\b/g,
        '<span class="text-purple-600 dark:text-purple-400 font-semibold">$1</span>'
      )
      .replace(
        /(#.*$)/gm,
        '<span class="text-gray-500 dark:text-gray-400 italic">$1</span>'
      )
      .replace(
        /('[^']*'|"[^"]*")/g,
        '<span class="text-green-600 dark:text-green-400">$1</span>'
      );
  }

  if (language === "json") {
    return code
      .replace(
        /("[^"]*")\s*:/g,
        '<span class="text-blue-600 dark:text-blue-400">$1</span>:'
      )
      .replace(
        /:\s*("[^"]*")/g,
        ': <span class="text-green-600 dark:text-green-400">$1</span>'
      )
      .replace(
        /:\s*(true|false|null|\d+)/g,
        ': <span class="text-orange-600 dark:text-orange-400">$1</span>'
      );
  }

  return code;
}

export function getLineNumbers(content: string): number[] {
  const lines = content.split("\n");
  return Array.from({ length: lines.length }, (_, i) => i + 1);
}
