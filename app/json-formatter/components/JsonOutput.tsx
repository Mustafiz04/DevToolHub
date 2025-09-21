import { useState, useRef, useEffect, forwardRef } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

interface JsonOutputProps {
  value: string
  isValid: boolean
  isLoading: boolean
}

export const JsonOutput = forwardRef<HTMLTextAreaElement, JsonOutputProps>(({ value, isValid, isLoading }, ref) => {
  const [copied, setCopied] = useState(false)
  const [stats, setStats] = useState({ characters: 0, lines: 0, size: 0 })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Calculate stats
  useEffect(() => {
    const characters = value.length
    const lines = value ? value.split('\n').length : 0
    const size = new Blob([value]).size
    setStats({ characters, lines, size })
  }, [value])

  const handleCopy = async () => {
    if (!value) return
    
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback for older browsers
      const textarea = textareaRef.current
      if (textarea) {
        textarea.select()
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    }
  }

  const handleSelectAll = () => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.select()
      textarea.setSelectionRange(0, textarea.value.length)
    }
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <Card className="p-0 overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">
            Formatted Output
          </h2>
          {isLoading && <LoadingSpinner size="sm" />}
        </div>
        
        <div className="flex items-center gap-2">
          {value && (
            <>
              <Button
                onClick={handleSelectAll}
                variant="ghost"
                size="sm"
              >
                Select All
              </Button>
              <Button
                onClick={handleCopy}
                variant={copied ? "primary" : "secondary"}
                size="sm"
              >
                {copied ? '✓ Copied!' : '📋 Copy'}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Output Area */}
      <div className="relative flex-1 min-h-0">
        <textarea
          ref={ref}
          value={value}
          readOnly
          placeholder={`Formatted JSON will appear here...

Click "Format" to beautify your JSON or "Minify" to compress it.`}
          className={`w-full h-full p-4 font-mono text-sm resize-none bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors ${
            isValid && value
              ? 'bg-green-50/50 dark:bg-green-950/20'
              : 'bg-muted/10'
          }`}
          spellCheck={false}
        />
        
        {/* Character position indicator */}
        {value && (
          <div className="absolute top-4 right-4 text-xs text-muted-foreground bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            {stats.lines} lines
          </div>
        )}
      </div>

      {/* Footer Stats */}
      {value && (
        <div className="flex items-center justify-between p-4 bg-muted/10 border-t border-border text-sm text-muted-foreground flex-shrink-0">
          <div className="flex items-center gap-6">
            <span>Size: {formatBytes(stats.size)}</span>
            <span>Lines: {stats.lines.toLocaleString()}</span>
            <span>Characters: {stats.characters.toLocaleString()}</span>
          </div>
          {isValid && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="font-medium">Valid JSON</span>
            </div>
          )}
        </div>
      )}
    </Card>
  )
})

// File location: components/json-formatter/JsonOutput.tsx