import { useState } from 'react'
import { JsonFormatterPreferences } from '@/types/json-formatter'
import { useJsonFormatterContext } from './JsonFormatterProvider'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

interface FormatterControlsProps {
  preferences: JsonFormatterPreferences
  onPreferencesChange: (preferences: Partial<JsonFormatterPreferences>) => void
  onFileUpload: () => void
  onDownload: () => void
  onClear: () => void
  onFormat: () => void
  onMinify: () => void
  onLoadTemplate: (templateData: string) => void
  canDownload: boolean
  canFormat: boolean
  isLoading: boolean
}

export function FormatterControls({
  preferences,
  onPreferencesChange,
  onFileUpload,
  onDownload,
  onClear,
  onFormat,
  onMinify,
  onLoadTemplate,
  canDownload,
  canFormat,
  isLoading
}: FormatterControlsProps) {
  const { sampleTemplates } = useJsonFormatterContext()
  const [selectedTemplate, setSelectedTemplate] = useState("")

  const handleTemplateChange = (value: string) => {
    setSelectedTemplate(value)
    if (value) {
      const template = sampleTemplates.find(t => t.name === value)
      if (template) {
        onLoadTemplate(template.data)
      }
    }
  }

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Sample Templates */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Sample Templates
          </label>
          <Select
            value={selectedTemplate}
            onValueChange={handleTemplateChange}
            placeholder="Choose a template..."
          >
            {sampleTemplates.map((template) => (
              <option key={template.name} value={template.name}>
                {template.name}
              </option>
            ))}
          </Select>
          {selectedTemplate && (
            <p className="text-xs text-muted-foreground mt-1">
              {sampleTemplates.find(t => t.name === selectedTemplate)?.description}
            </p>
          )}
        </div>

        {/* Indentation Settings */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Indentation
          </label>
          <Select
            value={preferences.indentSize.toString()}
            onValueChange={(value) => onPreferencesChange({ indentSize: parseInt(value) })}
          >
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="8">8 spaces</option>
          </Select>
        </div>

        {/* Formatting Options */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">
            Options
          </label>
          <div className="space-y-2">
            <Checkbox
              id="sortKeys"
              checked={preferences.sortKeys}
              onCheckedChange={(checked) => onPreferencesChange({ sortKeys: checked === true })}
              label="Sort Keys Alphabetically"
            />
            <Checkbox
              id="escapeSlashes"
              checked={preferences.escapeSlashes}
              onCheckedChange={(checked) => onPreferencesChange({ escapeSlashes: checked === true })}
              label="Escape Forward Slashes"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Quick Actions
          </label>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={onFormat}
              disabled={!canFormat || isLoading}
              variant="primary"
              size="sm"
            >
              {isLoading ? <LoadingSpinner size="sm" /> : null}
              Format
            </Button>
            <Button
              onClick={onMinify}
              disabled={!canFormat || isLoading}
              variant="secondary"
              size="sm"
            >
              Minify
            </Button>
          </div>
        </div>
      </div>

      {/* File Operations */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
        <Button
          onClick={onFileUpload}
          variant="outline"
          disabled={isLoading}
        >
          📁 Upload JSON File
        </Button>
        
        <Button
          onClick={onDownload}
          disabled={!canDownload || isLoading}
          variant="outline"
        >
          💾 Download JSON
        </Button>
        
        <Button
          onClick={onClear}
          variant="outline"
          disabled={isLoading}
        >
          🗑️ Clear All
        </Button>
      </div>

      {/* Keyboard Shortcuts Info */}
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <strong>Keyboard Shortcuts:</strong> Ctrl+Enter to format • Ctrl+Shift+M to minify • Ctrl+Shift+C to clear
        </p>
      </div>
    </div>
  )
}

// File location: components/json-formatter/FormatterControls.tsx