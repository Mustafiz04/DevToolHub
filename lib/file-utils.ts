import { FileData, FileProcessingOptions } from "@/types";
import JSZip from "jszip";

export class FileUtils {
  static readonly DEFAULT_OPTIONS: FileProcessingOptions = {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: [
      "text/plain",
      "image/jpeg",
      "image/png",
      "image/gif",
      "application/pdf",
      "application/json",
      "text/html",
      "text/css",
      "text/javascript",
    ],
  };

  /**
   * Validate file against options
   */
  static validateFile(
    file: File,
    options: FileProcessingOptions = this.DEFAULT_OPTIONS
  ): { valid: boolean; error?: string } {
    if (file.size > options.maxSize) {
      return {
        valid: false,
        error: `File size exceeds ${this.formatFileSize(
          options.maxSize
        )} limit`,
      };
    }

    if (!options.allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: `File type ${file.type} is not supported`,
      };
    }

    return { valid: true };
  }

  /**
   * Format file size in human readable format
   */
  static formatFileSize(bytes: number): string {
    const sizes = ["Bytes", "KB", "MB", "GB"];
    if (bytes === 0) return "0 Byte";
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i];
  }

  /**
   * Generate file preview
   */
  static async generatePreview(file: File): Promise<string | null> {
    if (file.type.startsWith("image/")) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
    }

    if (file.type === "text/plain" && file.size < 1024) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = () => resolve(null);
        reader.readAsText(file);
      });
    }

    return null;
  }

  /**
   * Process file into FileData structure
   */
  static async processFile(file: File): Promise<FileData> {
    const preview = await this.generatePreview(file);

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        const base64Content = result.split(",")[1];

        resolve({
          name: file.name,
          type: file.type,
          size: file.size,
          content: base64Content,
          preview: preview || undefined,
        });
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * Create actual ZIP file from multiple files
   */
  static async createZipDownload(
    files: { name: string; content: string }[],
    zipName: string = "batch-results.zip"
  ): Promise<void> {
    try {
      const zip = new JSZip();

      // Add each file to the ZIP
      files.forEach((file) => {
        zip.file(file.name, file.content);
      });

      // Generate the ZIP file
      const zipBlob = await zip.generateAsync({ type: "blob" });

      // Create download link
      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = zipName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to create ZIP file:", error);
      // Fallback to individual downloads
      this.createIndividualDownloads(files);
    }
  }

  /**
   * Fallback method for individual downloads (when ZIP fails)
   */
  private static createIndividualDownloads(
    files: { name: string; content: string }[]
  ): void {
    files.forEach((file, index) => {
      setTimeout(() => {
        const blob = new Blob([file.content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, index * 100);
    });
  }

  /**
   * Create ZIP from batch results with proper file structure
   */
  static async createBatchResultsZip(
    results: Array<{
      id: string;
      type: "text" | "file";
      input: string | File;
      output: string;
    }>
  ): Promise<void> {
    const files: { name: string; content: string }[] = [];

    results.forEach((result, index) => {
      if (result.output) {
        let filename: string;

        if (result.type === "file") {
          const originalFile = result.input as File;
          filename = `${originalFile.name}.base64.txt`;
        } else {
          filename = `text_${index + 1}.txt`;
        }

        files.push({
          name: filename,
          content: result.output,
        });
      }
    });

    if (files.length > 0) {
      await this.createZipDownload(files, "base64-batch-results.zip");
    }
  }

  /**
   * Download single file
   */
  static downloadSingleFile(
    content: string,
    filename: string,
    mimeType: string = "text/plain"
  ): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Check if JSZip is available
   */
  static isZipSupported(): boolean {
    try {
      return typeof JSZip !== "undefined";
    } catch {
      return false;
    }
  }
}
