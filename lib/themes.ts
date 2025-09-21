// lib/themes.ts

import type { Theme } from "@/types";

export const AVAILABLE_THEMES: Theme[] = [
  // Light Themes
  {
    name: "GitHub Light",
    value: "github-light",
    mode: "light",
    colors: {
      primary: "#0969da",
      background: "#ffffff",
      surface: "#f6f8fa",
      text: "#24292f",
    },
  },
  {
    name: "VS Code Light",
    value: "vscode-light",
    mode: "light",
    colors: {
      primary: "#005fb8",
      background: "#ffffff",
      surface: "#f8f8f8",
      text: "#333333",
    },
  },
  {
    name: "Solarized Light",
    value: "solarized-light",
    mode: "light",
    colors: {
      primary: "#268bd2",
      background: "#fdf6e3",
      surface: "#eee8d5",
      text: "#657b83",
    },
  },
  {
    name: "Material Light",
    value: "material-light",
    mode: "light",
    colors: {
      primary: "#1976d2",
      background: "#fafafa",
      surface: "#ffffff",
      text: "#212121",
    },
  },

  // Dark Themes
  {
    name: "GitHub Dark",
    value: "github-dark",
    mode: "dark",
    colors: {
      primary: "#58a6ff",
      background: "#0d1117",
      surface: "#161b22",
      text: "#f0f6fc",
    },
  },
  {
    name: "VS Code Dark",
    value: "vscode-dark",
    mode: "dark",
    colors: {
      primary: "#4fc3f7",
      background: "#1e1e1e",
      surface: "#2d2d30",
      text: "#cccccc",
    },
  },
  {
    name: "Dracula",
    value: "dracula",
    mode: "dark",
    colors: {
      primary: "#bd93f9",
      background: "#282a36",
      surface: "#44475a",
      text: "#f8f8f2",
    },
  },
  {
    name: "Nord Dark",
    value: "nord-dark",
    mode: "dark",
    colors: {
      primary: "#88c0d0",
      background: "#2e3440",
      surface: "#3b4252",
      text: "#eceff4",
    },
  },
  {
    name: "Monokai",
    value: "monokai",
    mode: "dark",
    colors: {
      primary: "#a6e22e",
      background: "#272822",
      surface: "#3e3d32",
      text: "#f8f8f2",
    },
  },
  {
    name: "One Dark Pro",
    value: "one-dark-pro",
    mode: "dark",
    colors: {
      primary: "#61afef",
      background: "#282c34",
      surface: "#21252b",
      text: "#abb2bf",
    },
  },
];

export function getThemeByValue(value: string): Theme | undefined {
  return AVAILABLE_THEMES.find((theme) => theme.value === value);
}

export function getDefaultTheme(mode: "light" | "dark"): Theme {
  if (mode === "dark") {
    return (
      AVAILABLE_THEMES.find((t) => t.value === "github-dark") ||
      AVAILABLE_THEMES[4]
    );
  }
  return (
    AVAILABLE_THEMES.find((t) => t.value === "github-light") ||
    AVAILABLE_THEMES[0]
  );
}

export function getLightThemes(): Theme[] {
  return AVAILABLE_THEMES.filter((theme) => theme.mode === "light");
}

export function getDarkThemes(): Theme[] {
  return AVAILABLE_THEMES.filter((theme) => theme.mode === "dark");
}
