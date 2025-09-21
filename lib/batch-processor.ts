import { BatchItem, BatchProgress } from "@/types";
import { Base64Utils } from "./base64";
import { FileUtils } from "./file-utils";

export class BatchProcessor {
  private items: BatchItem[] = [];
  private onProgress?: (progress: BatchProgress) => void;

  constructor(onProgress?: (progress: BatchProgress) => void) {
    this.onProgress = onProgress;
  }

  /**
   * Add text item to batch
   */
  addText(text: string): string {
    const id = this.generateId();
    this.items.push({
      id,
      type: "text",
      input: text,
      status: "pending",
    });
    return id;
  }

  /**
   * Add file item to batch
   */
  addFile(file: File): string {
    const id = this.generateId();
    this.items.push({
      id,
      type: "file",
      input: file,
      status: "pending",
    });
    return id;
  }

  /**
   * Process all items in batch
   */
  async processAll(encode: boolean = true): Promise<BatchItem[]> {
    const total = this.items.length;
    let completed = 0;
    let errors = 0;

    for (const item of this.items) {
      item.status = "processing";
      this.updateProgress({ total, completed, errors });

      try {
        if (item.type === "text") {
          const result = encode
            ? Base64Utils.encode(item.input as string)
            : Base64Utils.decode(item.input as string);

          if (result.success) {
            item.output = result.data;
            item.status = "completed";
          } else {
            item.error = result.error;
            item.status = "error";
            errors++;
          }
        } else {
          // File processing
          const file = item.input as File;
          const validation = FileUtils.validateFile(file);

          if (!validation.valid) {
            item.error = validation.error;
            item.status = "error";
            errors++;
          } else {
            if (encode) {
              const result = await Base64Utils.encodeFile(file);
              if (result.success) {
                item.output = result.data;
                item.status = "completed";
              } else {
                item.error = result.error;
                item.status = "error";
                errors++;
              }
            } else {
              // For decode mode, we'd need the Base64 content
              // This would typically come from user input
              item.error = "Decode mode for files not yet implemented";
              item.status = "error";
              errors++;
            }
          }
        }
      } catch (error) {
        item.error = "Processing failed";
        item.status = "error";
        errors++;
      }

      completed++;
      this.updateProgress({ total, completed, errors });

      // Add a small delay to show progress
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    return this.items;
  }

  /**
   * Get processing results
   */
  getResults(): BatchItem[] {
    return [...this.items];
  }

  /**
   * Get completed results only
   */
  getCompletedResults(): BatchItem[] {
    return this.items.filter(
      (item) => item.status === "completed" && item.output
    );
  }

  /**
   * Clear all items
   */
  clear(): void {
    this.items = [];
  }

  /**
   * Export results as proper ZIP file
   */
  async exportResults(): Promise<void> {
    const completedItems = this.getCompletedResults();

    if (completedItems.length === 0) {
      console.warn("No completed items to export");
      return;
    }

    // Filter to ensure all items have output
    const itemsWithOutput = completedItems.filter((item): item is BatchItem & { output: string } => 
      item.output !== undefined
    );

    await FileUtils.createBatchResultsZip(itemsWithOutput);
  }

  /**
   * Export single result
   */
  exportSingleResult(item: BatchItem): void {
    if (!item.output) return;

    const filename =
      item.type === "file"
        ? `${(item.input as File).name}.base64.txt`
        : `text_${item.id.slice(-6)}.txt`;

    FileUtils.downloadSingleFile(item.output, filename);
  }

  /**
   * Get export statistics
   */
  getStats(): {
    total: number;
    completed: number;
    errors: number;
    pending: number;
  } {
    return {
      total: this.items.length,
      completed: this.items.filter((item) => item.status === "completed")
        .length,
      errors: this.items.filter((item) => item.status === "error").length,
      pending: this.items.filter((item) => item.status === "pending").length,
    };
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  private updateProgress(progress: BatchProgress): void {
    if (this.onProgress) {
      this.onProgress(progress);
    }
  }
}
