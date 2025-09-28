"use client";

import { qrTypes } from "@/lib/qr-types";
import { sampleData } from "@/lib/utils";

interface QRDataFormProps {
  qrType: string;
  data: Record<string, any>;
  onChange: (data: Record<string, any>) => void;
}

export default function QRDataForm({
  qrType,
  data,
  onChange,
}: QRDataFormProps) {
  const type = qrTypes[qrType];
  if (!type) return null;

  const handleFieldChange = (fieldName: string, value: any) => {
    onChange({
      ...data,
      [fieldName]: value,
    });
  };

  const useSampleData = () => {
    const sample = sampleData[qrType];
    if (sample) {
      onChange(sample);
    }
  };

  const renderField = (field: any) => {
    const value = data[field.name] || "";

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            key={field.name}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            maxLength={field.maxLength}
            rows={2}
            className="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        );

      case "select":
        return (
          <select
            key={field.name}
            value={value || field.default}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            required={field.required}
            className="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {field.options?.map((option: string) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <label key={field.name} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={!!value}
              onChange={(e) => handleFieldChange(field.name, e.target.checked)}
              className="w-3 h-3 text-primary-600 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500 bg-white dark:bg-gray-700"
            />
            <span className="text-xs text-gray-700 dark:text-gray-300">{field.label}</span>
          </label>
        );

      default:
        return (
          <input
            key={field.name}
            type={field.type}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            step={field.step}
            className="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">
          {type.name} Data
        </h3>
        <button
          onClick={useSampleData}
          className="text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors whitespace-nowrap"
        >
          Use Sample
        </button>
      </div>

      <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">{type.description}</p>

      <div className="space-y-3">
        {type.fields.map((field) => (
          <div key={field.name} className="space-y-1">
            {field.type !== "checkbox" && (
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 truncate">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
            )}
            {renderField(field)}
            {field.maxLength && field.type === "textarea" && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {(data[field.name] || "").length}/{field.maxLength} characters
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
