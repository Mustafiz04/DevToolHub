"use client";

import { useState } from "react";

interface QRCustomizationProps {
  customization: any;
  onChange: (customization: any) => void;
}

export default function QRCustomization({
  customization,
  onChange,
}: QRCustomizationProps) {
  const [activeTab, setActiveTab] = useState("colors");

  const updateCustomization = (section: string, updates: any) => {
    onChange({
      ...customization,
      [section]: {
        ...customization[section],
        ...updates,
      },
    });
  };

  const frames = [
    { id: "none", name: "None", icon: "⬜" },
    { id: "simple", name: "Simple", icon: "🔳" },
    { id: "thick", name: "Thick", icon: "⬛" },
    { id: "rounded", name: "Rounded", icon: "🔘" },
    { id: "circle", name: "Circle", icon: "⭕" },
    { id: "badge", name: "Badge", icon: "🏷️" },
    { id: "gradient", name: "Gradient", icon: "🌈" },
  ];

  const tabs = [
    { id: "colors", name: "Colors", icon: "🎨" },
    { id: "shapes", name: "Shapes", icon: "🔷" },
    { id: "frame", name: "Frame", icon: "🖼️" },
    { id: "logo", name: "Logo", icon: "📷" },
    { id: "advanced", name: "Advanced", icon: "⚙️" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white">Customization</h3>

      {/* Tab Navigation */}
      <div className="space-y-3">
        {/* Main tabs */}
        <div className="grid grid-cols-2 gap-1">
          {tabs.slice(0, 4).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1
                ${
                  activeTab === tab.id
                    ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-700 shadow-sm"
                    : "bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-600"
                }
              `}
            >
              <span className="text-sm">{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>
        
        {/* Advanced tab */}
        <button
          onClick={() => setActiveTab("advanced")}
          className={`
            w-full px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1
            ${
              activeTab === "advanced"
                ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-700 shadow-sm"
                : "bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 hover:text-gray-800 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-600"
            }
          `}
        >
          <span className="text-sm">⚙️</span>
          <span>Advanced Settings</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        {/* Colors Tab */}
        {activeTab === "colors" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Foreground Color
                </label>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <input
                      type="color"
                      value={customization.colors.foreground}
                      onChange={(e) =>
                        updateCustomization("colors", {
                          foreground: e.target.value,
                        })
                      }
                      className="w-12 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    value={customization.colors.foreground}
                    onChange={(e) =>
                      updateCustomization("colors", {
                        foreground: e.target.value,
                      })
                    }
                    placeholder="#000000"
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Background Color
                </label>
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <input
                      type="color"
                      value={customization.colors.background}
                      onChange={(e) =>
                        updateCustomization("colors", {
                          background: e.target.value,
                        })
                      }
                      className="w-12 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    value={customization.colors.background}
                    onChange={(e) =>
                      updateCustomization("colors", {
                        background: e.target.value,
                      })
                    }
                    placeholder="#ffffff"
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={customization.colors.gradientEnabled}
                  onChange={(e) =>
                    updateCustomization("colors", {
                      gradientEnabled: e.target.checked,
                    })
                  }
                  className="w-4 h-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500 bg-white dark:bg-gray-700"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Enable Gradient</span>
              </label>
            </div>
          </div>
        )}

        {/* Shapes Tab */}
        {activeTab === "shapes" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Module Shape
              </label>
              <select
                value={customization.shapes.moduleShape}
                onChange={(e) =>
                  updateCustomization("shapes", { moduleShape: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="square">Square</option>
                <option value="dots">Dots</option>
                <option value="rounded">Rounded</option>
                <option value="classy">Classy</option>
                <option value="classy-rounded">Classy Rounded</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Corner Shape
              </label>
              <select
                value={customization.shapes.eyeShape}
                onChange={(e) =>
                  updateCustomization("shapes", { eyeShape: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="square">Square</option>
                <option value="dot">Dot</option>
                <option value="rounded">Rounded</option>
              </select>
            </div>
          </div>
        )}

        {/* Frame Tab */}
        {activeTab === "frame" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Frame Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {frames.map((frame) => (
                  <button
                    key={frame.id}
                    onClick={() =>
                      updateCustomization("frame", { type: frame.id })
                    }
                    className={`
                      p-3 rounded-lg border-2 text-center transition-all duration-200 hover:shadow-md
                      ${
                        customization.frame.type === frame.id
                          ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-md"
                          : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      }
                    `}
                  >
                    <div className="text-lg mb-1">{frame.icon}</div>
                    <div className="text-xs font-medium">{frame.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {customization.frame.type !== "none" && (
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Frame Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={customization.frame.color}
                      onChange={(e) =>
                        updateCustomization("frame", { color: e.target.value })
                      }
                      className="w-12 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-500 transition-colors"
                    />
                    <input
                      type="text"
                      value={customization.frame.color}
                      onChange={(e) =>
                        updateCustomization("frame", { color: e.target.value })
                      }
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Thickness: {customization.frame.thickness}px
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={customization.frame.thickness}
                    onChange={(e) =>
                      updateCustomization("frame", {
                        thickness: parseInt(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Logo Tab */}
        {activeTab === "logo" && (
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={customization.logo.enabled}
                  onChange={(e) =>
                    updateCustomization("logo", { enabled: e.target.checked })
                  }
                  className="w-4 h-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500 bg-white dark:bg-gray-700"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Add Logo</span>
              </label>
            </div>

            {customization.logo.enabled && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Logo Upload
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          updateCustomization("logo", {
                            image: e.target?.result,
                          });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Logo Size: {Math.round(customization.logo.size * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="0.5"
                    step="0.05"
                    value={customization.logo.size}
                    onChange={(e) =>
                      updateCustomization("logo", {
                        size: parseFloat(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Advanced Tab */}
        {activeTab === "advanced" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                QR Code Size: {customization.size}px
              </label>
              <input
                type="range"
                min="100"
                max="800"
                step="50"
                value={customization.size}
                onChange={(e) =>
                  onChange({ ...customization, size: parseInt(e.target.value) })
                }
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Margin: {customization.margin}px
              </label>
              <input
                type="range"
                min="0"
                max="20"
                value={customization.margin}
                onChange={(e) =>
                  onChange({ ...customization, margin: parseInt(e.target.value) })
                }
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Error Correction Level
              </label>
              <select
                value={customization.errorCorrection}
                onChange={(e) =>
                  onChange({ ...customization, errorCorrection: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="L">Low (7%)</option>
                <option value="M">Medium (15%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="H">High (30%)</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}