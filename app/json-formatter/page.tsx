"use client";

import { useCallback, useRef } from 'react'
import { JsonInput } from "./components/JsonInput";
import { JsonOutput } from "./components/JsonOutput";
import { FormatterControls } from "./components/FormatterControls";
import { FormatterStats } from "./components/FormatterStats";
import { useJsonFormatter } from "@/hooks/useJsonFormatter";
import { JsonFormatterProvider } from "./components/JsonFormatterProvider";
import { KeyboardShortcutsFooter } from './components/KeyboardShortcutsFooter'

export default function JsonFormatterPage() {
  const {
    inputJson,
    outputJson,
    error,
    isValid,
    isLoading,
    stats,
    preferences,
    formatJson,
    setInputJson,
    updatePreferences,
    clearAll,
    minifyJson,
    loadTemplate
  } = useJsonFormatter()
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLTextAreaElement>(null)

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === 'application/json') {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        setInputJson(content)
      }
      reader.readAsText(file)
    }
  }, [setInputJson])

  const handleDownload = useCallback(() => {
    if (!outputJson) return
    
    const blob = new Blob([outputJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'formatted.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [outputJson])

  const handleCopy = useCallback(async () => {
    if (!outputJson) return
    
    try {
      await navigator.clipboard.writeText(outputJson)
      // Show toast or success message
      console.log('Copied to clipboard!')
    } catch (err) {
      // Fallback for older browsers
      if (outputRef.current) {
        outputRef.current.select()
        document.execCommand('copy')
      }
    }
  }, [outputJson])

  const handleUpload = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  return (
    <JsonFormatterProvider>
      <div className="min-h-screen bg-background pb-20 dark:text-gray-100">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          
          <FormatterControls
            preferences={preferences}
            onPreferencesChange={updatePreferences}
            onFileUpload={handleUpload}
            onDownload={handleDownload}
            onClear={clearAll}
            onFormat={formatJson}
            onMinify={minifyJson}
            onLoadTemplate={loadTemplate}
            canDownload={!!outputJson}
            canFormat={!!inputJson}
            isLoading={isLoading}
          />
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6 h-[calc(100vh-200px)]">
            <JsonInput
              value={inputJson}
              onChange={setInputJson}
              error={error}
              isValid={isValid}
              isLoading={isLoading}
            />
            
            <JsonOutput
              ref={outputRef}
              value={outputJson}
              isValid={isValid}
              isLoading={isLoading}
            />
          </div>
          
          <FormatterStats stats={stats} />
          
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {/* Fixed Footer with Keyboard Shortcuts */}
        <KeyboardShortcutsFooter
          onFormat={formatJson}
          onMinify={minifyJson}
          onClear={clearAll}
          onCopy={handleCopy}
          onUpload={handleUpload}
          onDownload={handleDownload}
        />
      </div>
    </JsonFormatterProvider>
  )
}
