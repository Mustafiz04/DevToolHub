// components/ThemeProvider.tsx

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  AVAILABLE_THEMES,
  getDefaultTheme,
  getThemeByValue,
} from "@/lib/themes";
import type { ThemeMode, Theme } from "@/types";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  resolvedTheme: "light" | "dark";
  currentThemeConfig: Theme;
  availableThemes: Theme[];
  setSpecificTheme: (themeValue: string) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [specificTheme, setSpecificTheme] = useState<string>("");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem("theme") as ThemeMode;
    const savedSpecificTheme = localStorage.getItem("specificTheme") || "";

    if (savedTheme && ["light", "dark", "system"].includes(savedTheme)) {
      setTheme(savedTheme);
    }
    if (savedSpecificTheme) {
      setSpecificTheme(savedSpecificTheme);
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    // Save theme to localStorage
    localStorage.setItem("theme", theme);
    if (specificTheme) {
      localStorage.setItem("specificTheme", specificTheme);
    }

    // Resolve theme based on current setting
    let resolved: "light" | "dark" = "light";

    if (theme === "system") {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } else {
      resolved = theme;
    }

    setResolvedTheme(resolved);
    applyThemeToDocument(resolved);
  }, [theme, specificTheme, isHydrated]);

  // Listen for system theme changes
  useEffect(() => {
    if (!isHydrated) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (theme === "system") {
        const resolved = e.matches ? "dark" : "light";
        setResolvedTheme(resolved);
        applyThemeToDocument(resolved);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme, specificTheme, isHydrated]);

  const applyThemeToDocument = (resolved: "light" | "dark") => {
    const root = document.documentElement;

    // Remove all theme classes
    AVAILABLE_THEMES.forEach((t) => {
      root.classList.remove(t.value);
    });
    root.classList.remove("light", "dark");

    // Apply resolved theme class
    root.classList.add(resolved);

    // Apply specific theme if selected
    const currentTheme = getCurrentThemeConfig(resolved);
    if (currentTheme) {
      root.classList.add(currentTheme.value);

      // Apply CSS custom properties
      const style = root.style;
      style.setProperty("--theme-primary", currentTheme.colors.primary);
      style.setProperty("--theme-background", currentTheme.colors.background);
      style.setProperty("--theme-surface", currentTheme.colors.surface);
      style.setProperty("--theme-text", currentTheme.colors.text);
    }

    // Force re-render
    root.style.opacity = "0.99";
    setTimeout(() => {
      root.style.opacity = "1";
    }, 10);
  };

  const getCurrentThemeConfig = (mode: "light" | "dark"): Theme => {
    if (specificTheme) {
      const found = getThemeByValue(specificTheme);
      if (found && found.mode === mode) {
        return found;
      }
    }
    return getDefaultTheme(mode);
  };

  const handleSetSpecificTheme = (themeValue: string) => {
    const themeConfig = getThemeByValue(themeValue);
    if (themeConfig) {
      setSpecificTheme(themeValue);
      // Auto-switch to appropriate mode
      setTheme(themeConfig.mode);
    }
  };

  const contextValue: ThemeContextType = {
    theme,
    setTheme,
    resolvedTheme,
    currentThemeConfig: getCurrentThemeConfig(resolvedTheme),
    availableThemes: AVAILABLE_THEMES,
    setSpecificTheme: handleSetSpecificTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
