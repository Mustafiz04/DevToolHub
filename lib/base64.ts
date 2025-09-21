import { Base64Result, FileData } from "@/types";

export class Base64Utils {
  /**
   * Encode text to Base64
   */
  static encode(text: string): Base64Result {
    try {
      const encoded = btoa(unescape(encodeURIComponent(text)));
      return { success: true, data: encoded };
    } catch (error) {
      return {
        success: false,
        data: "",
        error: "Failed to encode text to Base64",
      };
    }
  }

  /**
   * Decode Base64 to text
   */
  static decode(base64: string): Base64Result {
    try {
      const cleaned = base64.replace(/\s/g, "");
      if (!this.isValidBase64(cleaned)) {
        return {
          success: false,
          data: "",
          error: "Invalid Base64 string format",
        };
      }
      const decoded = decodeURIComponent(escape(atob(cleaned)));
      return { success: true, data: decoded };
    } catch (error) {
      return {
        success: false,
        data: "",
        error: "Failed to decode Base64 string",
      };
    }
  }

  /**
   * Validate Base64 string format
   */
  static isValidBase64(str: string): boolean {
    if (!str || str.length % 4 !== 0) return false;
    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
    return base64Regex.test(str);
  }

  /**
   * Encode file to Base64
   */
  static async encodeFile(file: File): Promise<Base64Result> {
    try {
      const reader = new FileReader();
      return new Promise((resolve) => {
        reader.onload = (e) => {
          const result = e.target?.result as string;
          const base64 = result.split(",")[1]; // Remove data URL prefix
          resolve({ success: true, data: base64 });
        };
        reader.onerror = () => {
          resolve({
            success: false,
            data: "",
            error: "Failed to read file",
          });
        };
        reader.readAsDataURL(file);
      });
    } catch (error) {
      return {
        success: false,
        data: "",
        error: "Failed to encode file",
      };
    }
  }

  /**
   * Create downloadable file from Base64
   */
  static createDownloadableFile(
    base64: string,
    filename: string,
    mimeType: string = "text/plain"
  ): void {
    try {
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const blob = new Blob([bytes], { type: mimeType });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to create downloadable file:", error);
    }
  }
}
