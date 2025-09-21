import { JsonFormatterPreferences, JsonStats, JsonValidation } from '@/types/json-formatter'

export function validateJSON(jsonString: string): JsonValidation {
  if (!jsonString.trim()) {
    return { isValid: false, error: null }
  }

  try {
    JSON.parse(jsonString)
    return { isValid: true, error: null }
  } catch (error) {
    let errorMessage = 'Invalid JSON'
    
    if (error instanceof SyntaxError) {
      // Clean up the error message for better user experience
      errorMessage = error.message
        .replace(/^Unexpected token/, 'Unexpected character')
        .replace(/in JSON at position (\d+)/, (match, pos) => {
          const position = parseInt(pos)
          const lines = jsonString.substring(0, position).split('\n')
          const line = lines.length
          const column = lines[lines.length - 1].length + 1
          return `at line ${line}, column ${column}`
        })
    }
    
    return { isValid: false, error: errorMessage }
  }
}

export function formatJSON(jsonString: string, preferences: JsonFormatterPreferences): string {
  try {
    let parsed = JSON.parse(jsonString)
    
    // Sort keys if requested
    if (preferences.sortKeys) {
      parsed = sortObjectKeys(parsed)
    }
    
    // Format with specified indentation
    const indentString = ' '.repeat(preferences.indentSize)
    let formatted = JSON.stringify(parsed, null, indentString)
    
    // Escape slashes if requested
    if (preferences.escapeSlashes) {
      formatted = formatted.replace(/\//g, '\\/')
    }
    
    return formatted
  } catch (error) {
    throw new Error(`Formatting failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export function minifyJSON(jsonString: string): string {
  try {
    const parsed = JSON.parse(jsonString)
    return JSON.stringify(parsed)
  } catch (error) {
    throw new Error(`Minification failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export function calculateStats(text: string): JsonStats {
  const characters = text.length
  const lines = text.split('\n').length
  const size = new Blob([text]).size
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  
  return { characters, lines, size, words }
}

export function sortObjectKeys(obj: any): any {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sortObjectKeys)
  }
  
  const sortedKeys = Object.keys(obj).sort()
  const sortedObj: any = {}
  
  sortedKeys.forEach(key => {
    sortedObj[key] = sortObjectKeys(obj[key])
  })
  
  return sortedObj
}

export function prettifyJSON(jsonString: string, indentSize: number = 4): string {
  try {
    const parsed = JSON.parse(jsonString)
    return JSON.stringify(parsed, null, indentSize)
  } catch (error) {
    return jsonString // Return original if parsing fails
  }
}

export function compressJSON(jsonString: string): string {
  try {
    const parsed = JSON.parse(jsonString)
    return JSON.stringify(parsed)
  } catch (error) {
    return jsonString // Return original if parsing fails
  }
}

export function extractJsonFromText(text: string): string | null {
  // Try to find JSON within text (useful for extracting JSON from mixed content)
  const jsonRegex = /\{[\s\S]*\}|\[[\s\S]*\]/
  const match = text.match(jsonRegex)
  
  if (match) {
    try {
      JSON.parse(match[0])
      return match[0]
    } catch {
      return null
    }
  }
  
  return null
}

export function isValidJsonString(str: string): boolean {
  try {
    JSON.parse(str)
    return true
  } catch {
    return false
  }
}

export function jsonStringify(obj: any, space?: number): string {
  return JSON.stringify(obj, null, space)
}

export function safeJsonParse<T = any>(jsonString: string, defaultValue: T): T {
  try {
    return JSON.parse(jsonString)
  } catch {
    return defaultValue
  }
}

// File location: lib/json-utils.ts