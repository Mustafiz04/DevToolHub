'use client'

import { useState, useCallback, useEffect } from 'react'
import { JsonFormatterPreferences, JsonStats } from '@/types/json-formatter'
import { formatJSON, minifyJSON, validateJSON, calculateStats } from '@/lib/json-utils'
import { useLocalStorage } from './useLocalStorage'
import { useDebounce } from './useDebounce'

const defaultPreferences: JsonFormatterPreferences = {
  indentSize: 4,
  sortKeys: false,
  escapeSlashes: false,
}

export function useJsonFormatter() {
  const [inputJson, setInputJson] = useState('')
  const [outputJson, setOutputJson] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isValid, setIsValid] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [stats, setStats] = useState<JsonStats>({ characters: 0, lines: 0, size: 0, words: 0 })
  
  const [preferences, setPreferences] = useLocalStorage<JsonFormatterPreferences>(
    'json-formatter-preferences',
    defaultPreferences
  )

  // Debounce input validation to improve performance
  const debouncedInput = useDebounce(inputJson, 300)

  // Validate JSON whenever debounced input changes
  useEffect(() => {
    if (!debouncedInput.trim()) {
      setError(null)
      setIsValid(false)
      setStats({ characters: 0, lines: 0, size: 0, words: 0 })
      return
    }

    setIsLoading(true)
    
    // Use setTimeout to make validation async and prevent blocking
    const timer = setTimeout(() => {
      const validation = validateJSON(debouncedInput)
      setError(validation.error)
      setIsValid(validation.isValid)
      setStats(calculateStats(debouncedInput))
      setIsLoading(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [debouncedInput])

  // Format JSON with current preferences
  const formatJson = useCallback(async () => {
    if (!inputJson.trim()) return

    setIsLoading(true)
    try {
      // Use setTimeout to make formatting async
      const formatted = await new Promise<string>((resolve, reject) => {
        setTimeout(() => {
          try {
            const result = formatJSON(inputJson, preferences)
            resolve(result)
          } catch (err) {
            reject(err)
          }
        }, 50)
      })
      
      setOutputJson(formatted)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Formatting failed')
    } finally {
      setIsLoading(false)
    }
  }, [inputJson, preferences])

  // Minify JSON
  const minifyJson = useCallback(async () => {
    if (!inputJson.trim()) return

    setIsLoading(true)
    try {
      const minified = await new Promise<string>((resolve, reject) => {
        setTimeout(() => {
          try {
            const result = minifyJSON(inputJson)
            resolve(result)
          } catch (err) {
            reject(err)
          }
        }, 50)
      })
      
      setOutputJson(minified)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Minification failed')
    } finally {
      setIsLoading(false)
    }
  }, [inputJson])

  // Load template data
  const loadTemplate = useCallback((templateData: string) => {
    setInputJson(templateData)
    setOutputJson('')
  }, [])

  // Update preferences
  const updatePreferences = useCallback((newPreferences: Partial<JsonFormatterPreferences>) => {
    setPreferences({ ...preferences, ...newPreferences })
  }, [setPreferences, preferences])

  // Clear all content
  const clearAll = useCallback(() => {
    setInputJson('')
    setOutputJson('')
    setError(null)
    setIsValid(false)
    setStats({ characters: 0, lines: 0, size: 0, words: 0 })
  }, [])

  // Global event listeners for keyboard shortcuts
  useEffect(() => {
    const handleKeyboardShortcuts = (event: CustomEvent) => {
      switch (event.type) {
        case 'formatJson':
          formatJson()
          break
        case 'minifyJson':
          minifyJson()
          break
        case 'clearJson':
          clearAll()
          break
      }
    }

    window.addEventListener('formatJson', handleKeyboardShortcuts as EventListener)
    window.addEventListener('minifyJson', handleKeyboardShortcuts as EventListener)
    window.addEventListener('clearJson', handleKeyboardShortcuts as EventListener)

    return () => {
      window.removeEventListener('formatJson', handleKeyboardShortcuts as EventListener)
      window.removeEventListener('minifyJson', handleKeyboardShortcuts as EventListener)
      window.removeEventListener('clearJson', handleKeyboardShortcuts as EventListener)
    }
  }, [formatJson, minifyJson, clearAll])

  return {
    inputJson,
    outputJson,
    error,
    isValid,
    isLoading,
    stats,
    preferences,
    setInputJson,
    formatJson,
    minifyJson,
    loadTemplate,
    updatePreferences,
    clearAll
  }
}

// File location: hooks/useJsonFormatter.ts