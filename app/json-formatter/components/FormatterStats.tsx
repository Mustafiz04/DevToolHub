import { JsonStats } from "@/types/json-formatter";
import { Card } from "@/components/ui/Card";

interface FormatterStatsProps {
  stats: JsonStats;
}

export function FormatterStats({ stats }: FormatterStatsProps) {
  if (!stats.characters) return null;

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <Card className="mt-6 p-4">
      <h3 className="text-lg font-semibold text-foreground mb-3">Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {stats.characters.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">Characters</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {stats.lines.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">Lines</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {formatBytes(stats.size)}
          </div>
          <div className="text-sm text-muted-foreground">File Size</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {stats.words?.toLocaleString() || 0}
          </div>
          <div className="text-sm text-muted-foreground">Words</div>
        </div>
      </div>
    </Card>
  );
}

// File location: components/json-formatter/FormatterStats.tsx
