"use client";

import { useState, useEffect } from "react";
import QRTypeSelector from "./components/QRTypeSelector";
import QRDataForm from "./components/QRDataForm";
import QRPreview from "./components/QRPreview";
import QRCustomization from "./components/QRCustomization";
import ExportPanel from "./components/ExportPanel";
import { useQRGenerator } from "@/hooks/useQRGenerator";
import { QRType } from "@/types/qr";
import { FeaturesSection } from "@/components/FeaturesSection";

export default function QRGeneratorPage() {
  const {
    currentType,
    currentData,
    customization,
    setCurrentType,
    setCurrentData,
    setCustomization,
    generateQRCode,
    exportQR,
    qrInstance,
  } = useQRGenerator();

  const [activeTab, setActiveTab] = useState("data");
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const tabs = [
    { id: "data", name: "Data", icon: "📝", description: "QR Code Content" },
    { id: "style", name: "Style", icon: "🎨", description: "Customization" },
    { id: "export", name: "Export", icon: "📤", description: "Download & Share" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 dark:text-gray-100">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              🔳 QR Code Generator Suite
            </h1>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              Create professional QR codes with custom styles and multiple formats
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Left Panel - Tabs */}
          <div className="xl:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        flex-1 px-3 py-3 text-xs sm:text-sm font-medium transition-colors
                        ${
                          activeTab === tab.id
                            ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border-b-2 border-primary-500"
                            : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                        }
                      `}
                    >
                      <div className="flex flex-col items-center space-y-1">
                        <span className="text-lg">{tab.icon}</span>
                        <span className="truncate">{tab.name}</span>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-4 max-h-[70vh] overflow-y-auto">
                {activeTab === "data" && (
                  <div className="space-y-4">
                    <QRTypeSelector
                      currentType={currentType}
                      onTypeChange={setCurrentType}
                    />
                  </div>
                )}

                {activeTab === "style" && (
                  <QRCustomization
                    customization={customization}
                    onChange={setCustomization}
                  />
                )}

                {activeTab === "export" && (
                  <ExportPanel
                    onExport={exportQR}
                    qrInstance={qrInstance}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Center Panel - Data Form */}
          <div className="xl:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-full">
              <div className="p-4 h-full overflow-y-auto">
                <QRDataForm
                  qrType={currentType}
                  data={currentData}
                  onChange={setCurrentData}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="xl:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 h-full">
              <div className="p-4 h-full">
                <QRPreview
                  qrType={currentType}
                  data={currentData}
                  customization={customization}
                  onQRGenerated={generateQRCode}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}