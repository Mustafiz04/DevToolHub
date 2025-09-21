import { ClipboardResult } from "@/types";

export class ClipboardUtils {
  /**
   * Copy text to clipboard using modern API with fallback
   */
  static async copy(text: string): Promise<ClipboardResult> {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return { success: true, message: "Copied to clipboard!" };
      }

      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (successful) {
        return { success: true, message: "Copied to clipboard!" };
      } else {
        return { success: false, message: "Failed to copy to clipboard" };
      }
    } catch (error) {
      return { success: false, message: "Clipboard access denied" };
    }
  }

  /**
   * Check if clipboard API is available
   */
  static isSupported(): boolean {
    return !!(navigator.clipboard || document.queryCommandSupported?.("copy"));
  }
}
