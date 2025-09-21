// components/FeaturesSection.tsx - MOBILE RESPONSIVE

"use client";

import { useState } from "react";

export function FeaturesSection() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    {
      id: 1,
      icon: "🔍",
      title: "Advanced Diff Algorithms",
      description:
        "Myers (Git-standard), character-level, and word-level comparison algorithms for precise analysis",
      color: "from-blue-500 to-purple-600",
    },
    {
      id: 2,
      icon: "🎨",
      title: "Syntax Highlighting",
      description:
        "Support for 19+ programming languages with intelligent auto-detection and highlighting",
      color: "from-green-500 to-blue-500",
    },
    {
      id: 3,
      icon: "👀",
      title: "Multiple View Modes",
      description:
        "Side-by-side, unified, and inline diff viewing options with responsive design",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      icon: "⌨️",
      title: "Keyboard Shortcuts",
      description:
        "Professional hotkeys for comparison, navigation, and export operations",
      color: "from-gray-500 to-slate-600",
    },
    {
      id: 5,
      icon: "📤",
      title: "Export & Share",
      description:
        "Export to HTML, text, JSON, or Markdown. Generate shareable URLs for collaboration",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 6,
      icon: "🌙",
      title: "Theme Support",
      description:
        "Light, dark, and system theme options with persistent preferences",
      color: "from-indigo-500 to-blue-600",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header - Mobile responsive */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 px-4">
            Professional Developer Tools
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
            Built with the same attention to detail as industry-standard
            development tools
          </p>
        </div>

        {/* Features Grid - Mobile responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-2 sm:px-0">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
              className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Background Gradient (on hover) */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              {/* Icon */}
              <div className="relative mb-3 sm:mb-4">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${
                    feature.color
                  } flex items-center justify-center text-white text-xl sm:text-2xl transform transition-transform duration-300 ${
                    hoveredFeature === index ? "scale-110 rotate-3" : ""
                  }`}
                >
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-600 dark:group-hover:from-white dark:group-hover:to-gray-300 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover Arrow - Hidden on mobile for better touch experience */}
              <div
                className={`absolute top-4 sm:top-6 right-4 sm:right-6 text-gray-400 transition-all duration-300 hidden sm:block ${
                  hoveredFeature === index
                    ? "translate-x-1 text-gray-600 dark:text-gray-300"
                    : ""
                }`}
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA - Mobile responsive */}
        <div className="text-center mt-8 sm:mt-12 px-4">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>Fast, reliable, and built for developers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
