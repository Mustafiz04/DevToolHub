"use client";

import { useState } from "react";

interface ImagePreviewProps {
  imageUrl: string;
  fileName: string;
}

export default function ImagePreview({
  imageUrl,
  fileName,
}: ImagePreviewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Create different preview styles/crops
  const previewStyles = [
    { name: "Original", className: "object-contain" },
    { name: "Cover", className: "object-cover" },
    { name: "Top", className: "object-cover object-top" },
    { name: "Center", className: "object-cover object-center" },
    { name: "Bottom", className: "object-cover object-bottom" },
    { name: "Left", className: "object-cover object-left" },
    { name: "Right", className: "object-cover object-right" },
    { name: "Fill", className: "object-fill" },
    { name: "Scale Down", className: "object-scale-down" },
  ];

  return (
    <div className="space-y-4">
      {/* Main Preview */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <div className="aspect-video max-w-md mx-auto bg-white dark:bg-gray-700 rounded border">
          <img
            src={imageUrl}
            alt={fileName}
            className={`w-full h-full rounded ${previewStyles[selectedIndex].className}`}
          />
        </div>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
          {previewStyles[selectedIndex].name} View
        </p>
      </div>

      {/* Thumbnail Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-2">
        {previewStyles.map((style, index) => (
          <div
            key={index}
            className={`aspect-square cursor-pointer rounded border-2 transition-all duration-200 hover:scale-105 ${
              selectedIndex === index
                ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
            }`}
            onClick={() => setSelectedIndex(index)}
          >
            <img
              src={imageUrl}
              alt={`${fileName} - ${style.name}`}
              className={`w-full h-full rounded ${style.className}`}
              title={style.name}
            />
          </div>
        ))}
      </div>

      {/* Preview Info */}
      <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
        Click on thumbnails to see different preview styles
      </div>
    </div>
  );
}
