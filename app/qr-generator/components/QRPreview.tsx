"use client";

import { useEffect, useRef, useState } from "react";
import { generateQRData } from "@/lib/qr-generator";
import QRCodeStyling from "qr-code-styling";

interface QRPreviewProps {
  qrType: string;
  data: Record<string, any>;
  customization: any;
  onQRGenerated?: (qrInstance: any) => void;
}

export default function QRPreview({
  qrType,
  data,
  customization,
  onQRGenerated,
}: QRPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [qrInstance, setQrInstance] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    generateQR();
  }, [qrType, data, customization]);

  const generateQR = async () => {
    if (!containerRef.current) return;

    try {
      setIsLoading(true);
      setError(null);

      // Clear previous QR code
      containerRef.current.innerHTML = "";

      // Generate QR data string
      const qrData = generateQRData(qrType, data);

      if (!qrData) {
        setError("Please fill in the required fields");
        return;
      }

      // QR Code Styling library is now imported directly

      // Create QR code instance
      const qrCode = new QRCodeStyling({
        width: customization.size || 300,
        height: customization.size || 300,
        type: "svg",
        data: qrData,
        margin: customization.margin || 4,
        qrOptions: {
          typeNumber: 0,
          mode: "Byte",
          errorCorrectionLevel: customization.errorCorrection || "M",
        },
        imageOptions: {
          hideBackgroundDots: true,
          imageSize: 0.4,
          margin: 0,
          crossOrigin: "anonymous",
        },
        dotsOptions: {
          color: customization.colors.foreground || "#000000",
          type: customization.shapes.moduleShape || "square",
        },
        backgroundOptions: {
          color: customization.colors.background || "#ffffff",
        },
        cornersSquareOptions: {
          color: customization.colors.foreground || "#000000",
          type: customization.shapes.eyeShape || "square",
        },
        cornersDotOptions: {
          color: customization.colors.foreground || "#000000",
          type: customization.shapes.eyeShape || "square",
        },
      });

      // Apply logo if enabled
      if (customization.logo.enabled && customization.logo.image) {
        qrCode.update({
          image: customization.logo.image,
          imageOptions: {
            hideBackgroundDots: true,
            imageSize: customization.logo.size || 0.3,
            margin: 5,
          },
        });
      }

      // Render QR code
      await qrCode.append(containerRef.current);

      setQrInstance(qrCode);
      onQRGenerated?.(qrCode);
    } catch (err) {
      console.error("QR Generation Error:", err);
      setError("Failed to generate QR code");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">QR Code Preview</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Your QR code will appear below with real-time updates
        </p>
      </div>

      <div
        className={`
        relative bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden
        ${
          customization.frame.type === "simple"
            ? "rounded-lg border-4"
            : customization.frame.type === "thick"
            ? "rounded-lg border-8"
            : customization.frame.type === "rounded"
            ? "rounded-2xl border-4"
            : customization.frame.type === "circle"
            ? "rounded-full border-4"
            : customization.frame.type === "badge"
            ? "rounded-3xl border-4 shadow-2xl"
            : customization.frame.type === "gradient"
            ? "rounded-xl border-4 bg-gradient-to-br from-blue-500 to-purple-600 p-2"
            : "rounded-xl"
        }
      `}
      style={{
        borderColor: customization.frame.type !== "none" ? customization.frame.color : undefined,
        borderWidth: customization.frame.type !== "none" ? `${customization.frame.thickness}px` : undefined,
      }}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 bg-opacity-75 z-10">
            <div className="flex flex-col items-center space-y-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
              <p className="text-sm text-gray-600 dark:text-gray-300">Generating QR code...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-8 text-center">
            <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📱</div>
            <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Please check your data and try again
            </p>
          </div>
        )}

        <div
          ref={containerRef}
          className="qr-container min-h-[300px] min-w-[300px] max-w-full max-h-[500px] flex items-center justify-center p-4 overflow-hidden"
          style={{
            width: `${Math.min(customization.size || 300, 500)}px`,
            height: `${Math.min(customization.size || 300, 500)}px`,
          }}
        />
      </div>

      {/* QR Info */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 w-full max-w-md">
        <div className="text-center text-sm text-gray-600 dark:text-gray-300 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">Size:</span>
            <span>{customization.size || 300}×{customization.size || 300}px</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Error Correction:</span>
            <span>{customization.errorCorrection || "M"}</span>
          </div>
          {customization.frame.type !== "none" && (
            <div className="flex justify-between">
              <span className="font-medium">Frame:</span>
              <span className="capitalize">{customization.frame.type}</span>
            </div>
          )}
          {customization.logo.enabled && (
            <div className="flex justify-between">
              <span className="font-medium">Logo:</span>
              <span>Enabled</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
