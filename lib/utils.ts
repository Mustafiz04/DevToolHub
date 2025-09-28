// lib/utils.ts

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

export function detectLanguageFromExtension(filename: string): string {
  const extension = filename.split(".").pop()?.toLowerCase();

  const extensionMap: Record<string, string> = {
    js: "javascript",
    jsx: "javascript",
    ts: "typescript",
    tsx: "typescript",
    py: "python",
    java: "java",
    cpp: "cpp",
    c: "cpp",
    cs: "csharp",
    php: "php",
    rb: "ruby",
    go: "go",
    rs: "rust",
    html: "html",
    htm: "html",
    css: "css",
    json: "json",
    xml: "xml",
    sql: "sql",
    yml: "yaml",
    yaml: "yaml",
    md: "markdown",
    txt: "plaintext",
  };

  return extensionMap[extension || ""] || "plaintext";
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string = "text/plain"
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

// Qr Code
export const sampleData: Record<string, Record<string, any>> = {
  url: {
    url: "https://example.com",
  },

  text: {
    text: "Hello, World! This is a sample QR code with plain text content.",
  },

  email: {
    email: "contact@example.com",
    subject: "Hello from QR Code",
    body: "This email was generated from a QR code!",
  },

  sms: {
    phone: "+1234567890",
    message: "Hello from QR Code!",
  },

  vcard: {
    firstName: "John",
    lastName: "Doe",
    organization: "Tech Corp",
    title: "Software Engineer",
    phone: "+1234567890",
    email: "john@techcorp.com",
    website: "https://johndoe.com",
    address: "123 Tech Street, Silicon Valley, CA 94000",
  },

  wifi: {
    ssid: "MyWiFiNetwork",
    password: "SecurePassword123",
    security: "WPA2",
    hidden: false,
  },

  bitcoin: {
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    amount: "0.001",
    label: "Sample Payment",
    message: "Thank you for your purchase!",
  },

  twitter: {
    username: "@elonmusk",
    url: "https://twitter.com/elonmusk",
  },

  facebook: {
    username: "zuck",
    url: "https://facebook.com/zuck",
  },

  pdf: {
    url: "https://www.adobe.com/content/dam/acom/en/devnet/acrobat/pdfs/pdf_open_parameters.pdf",
    title: "PDF Open Parameters",
    description: "Adobe PDF documentation",
  },

  mp3: {
    url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3",
    title: "Bell Sound",
    artist: "Sound Effects",
  },

  appstore: {
    appName: "WhatsApp",
    platform: "Both",
    iosUrl: "https://apps.apple.com/us/app/whatsapp-messenger/id310633997",
    androidUrl: "https://play.google.com/store/apps/details?id=com.whatsapp",
  },

  images: {
    url: "https://via.placeholder.com/600x400/4299e1/ffffff?text=Sample+Image",
    title: "Sample Image",
    description: "A placeholder image for demonstration",
  },

  barcode: {
    type: "Code128",
    data: "123456789012",
  },
};

export function showToast(
  message: string,
  type: "success" | "error" | "info" = "info"
): void {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  // Add to DOM
  document.body.appendChild(toast);

  // Show toast
  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  // Remove toast
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      if (toast.parentNode) {
        document.body.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return emailRegex.test(email);
}
