"use client";

import { useState, useCallback, useEffect } from "react";
import { QRCustomization, ExportSettings, QRHistoryItem } from "@/types/qr";
import { generateQRData, exportQRCode } from "@/lib/qr-generator";

const defaultCustomization: QRCustomization = {
  colors: {
    foreground: "#000000",
    background: "#ffffff",
    gradientEnabled: false,
    gradientType: "linear",
    gradientStops: ["#000000", "#333333"],
  },
  shapes: {
    eyeShape: "square",
    moduleShape: "square",
  },
  logo: {
    enabled: false,
    image: null,
    size: 0.3,
  },
  frame: {
    type: "none",
    color: "#000000",
    thickness: 3,
    opacity: 1.0,
  },
  errorCorrection: "M",
  size: 300,
  margin: 4,
};

export function useQRGenerator() {
  const [currentType, setCurrentType] = useState("url");
  const [currentData, setCurrentData] = useState<Record<string, any>>({});
  const [customization, setCustomization] =
    useState<QRCustomization>(defaultCustomization);
  const [exportSettings, setExportSettings] = useState<ExportSettings>({
    format: "png",
    size: 800,
  });
  const [qrInstance, setQrInstance] = useState<any>(null);
  const [history, setHistory] = useState<QRHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("qr-generator-history");
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch (error) {
      console.error("Failed to load history:", error);
    }
  }, []);

  // Save history to localStorage when it changes
  useEffect(() => {
    try {
      localStorage.setItem("qr-generator-history", JSON.stringify(history));
    } catch (error) {
      console.error("Failed to save history:", error);
    }
  }, [history]);

  // Reset data when QR type changes
  useEffect(() => {
    setCurrentData({});
  }, [currentType]);

  const generateQRCode = useCallback((instance: any) => {
    setQrInstance(instance);
  }, []);

  const exportQR = useCallback(
    async (format: string, options: any = {}) => {
      if (!qrInstance) {
        throw new Error("No QR code generated");
      }

      setIsLoading(true);
      try {
        await exportQRCode(qrInstance, format, {
          size: options.size || exportSettings.size,
          filename: options.filename,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [qrInstance, exportSettings]
  );

  const saveToHistory = useCallback(() => {
    const qrData = generateQRData(currentType, currentData);
    if (!qrData) return;

    const historyItem: QRHistoryItem = {
      id: Date.now().toString(),
      type: currentType,
      data: currentData,
      customization: customization,
      timestamp: new Date(),
    };

    setHistory((prev) => [historyItem, ...prev.slice(0, 49)]); // Keep last 50 items
  }, [currentType, currentData, customization]);

  const loadFromHistory = useCallback((item: QRHistoryItem) => {
    setCurrentType(item.type);
    setCurrentData(item.data);
    setCustomization(item.customization);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem("qr-generator-history");
  }, []);

  return {
    // State
    currentType,
    currentData,
    customization,
    exportSettings,
    qrInstance,
    history,
    isLoading,

    // Actions
    setCurrentType,
    setCurrentData,
    setCustomization,
    setExportSettings,
    generateQRCode,
    exportQR,
    saveToHistory,
    loadFromHistory,
    clearHistory,
  };
}
