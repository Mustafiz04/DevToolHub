
import TabNavigation from "@/components/ui/tabNavigation";
import TextEncoder from "./TextEncoder";
import FileEncoder from "./FileEncoder";
import BatchProcessor from "./BatchProcessor";

export default function FeaturesSection() {
  const tabs = [
    { id: "text", label: "Text", component: TextEncoder },
    { id: "file", label: "File", component: FileEncoder },
    { id: "batch", label: "Batch", component: BatchProcessor },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Base64 Encoder/Decoder
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Encode and decode Base64 strings with file support and batch
          processing. Perfect for developers working with data encoding, API
          testing, and file handling.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <TabNavigation tabs={tabs} />
      </div>
    </div>
  );
}
