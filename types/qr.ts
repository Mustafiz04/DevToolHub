export interface QRField {
  name: string;
  type:
    | "text"
    | "textarea"
    | "url"
    | "email"
    | "tel"
    | "number"
    | "select"
    | "checkbox"
    | "password"
    | "datetime-local";
  label: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  step?: string;
  options?: string[];
  default?: string | boolean;
}

export interface QRType {
  id: string;
  name: string;
  icon: string;
  category?: string;
  description?: string;
  fields: QRField[];
}

export interface QRCustomization {
  colors: {
    foreground: string;
    background: string;
    gradientEnabled: boolean;
    gradientType: "linear" | "radial";
    gradientStops: string[];
  };
  shapes: {
    eyeShape: "square" | "dot" | "rounded";
    moduleShape: "square" | "dots" | "rounded" | "classy" | "classy-rounded";
  };
  logo: {
    enabled: boolean;
    image: string | null;
    size: number;
  };
  frame: {
    type:
      | "none"
      | "simple"
      | "thick"
      | "rounded"
      | "circle"
      | "badge"
      | "gradient";
    color: string;
    thickness: number;
    opacity: number;
  };
  errorCorrection: "L" | "M" | "Q" | "H";
  size: number;
  margin: number;
}

export interface ExportSettings {
  format: "png" | "jpg" | "svg" | "pdf";
  size: number;
  quality?: number;
}

export interface QRHistoryItem {
  id: string;
  type: string;
  data: Record<string, any>;
  customization: QRCustomization;
  timestamp: Date;
  preview?: string;
}
