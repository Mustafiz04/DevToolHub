export interface JsonFormatterPreferences {
  indentSize: number;
  sortKeys: boolean;
  escapeSlashes: boolean;
}

export interface JsonStats {
  characters: number;
  lines: number;
  size: number;
  words?: number;
}

export interface JsonValidation {
  isValid: boolean;
  error: string | null;
}

export interface JsonTemplate {
  name: string;
  data: string;
  description?: string;
}

export interface JsonFormatterState {
  input: string;
  output: string;
  error: string | null;
  isValid: boolean;
  isLoading: boolean;
  stats: JsonStats;
  preferences: JsonFormatterPreferences;
}

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonObject
  | JsonArray;

export interface JsonObject {
  [key: string]: JsonValue;
}

export interface JsonArray extends Array<JsonValue> {}

export interface FormatterAction {
  type: "FORMAT" | "MINIFY" | "CLEAR" | "SET_INPUT" | "SET_PREFERENCES";
  payload?: any;
}

export interface ValidationError {
  message: string;
  line?: number;
  column?: number;
  position?: number;
}

export interface FormattingOptions extends JsonFormatterPreferences {
  replacer?: (key: string, value: any) => any;
  reviver?: (key: string, value: any) => any;
}

// File location: types/json-formatter.ts
