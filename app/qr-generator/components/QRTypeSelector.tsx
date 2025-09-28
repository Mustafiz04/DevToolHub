'use client'

import { useState } from 'react'
import { qrTypes } from '@/lib/qr-types'
import { QRType } from '@/types/qr'

interface QRTypeSelectorProps {
  currentType: string
  onTypeChange: (type: string) => void
}

export default function QRTypeSelector({ currentType, onTypeChange }: QRTypeSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredTypes = Object.values(qrTypes).filter(type =>
    type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.description?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const groupedTypes = filteredTypes.reduce((groups, type) => {
    const category = type.category || 'other'
    if (!groups[category]) groups[category] = []
    groups[category].push(type)
    return groups
  }, {} as Record<string, QRType[]>)

  const categoryNames: Record<string, string> = {
    basic: 'Basic',
    contact: 'Communication',
    social: 'Social Media',
    files: 'Files & Media',
    crypto: 'Cryptocurrency',
    network: 'Network',
    apps: 'Applications',
    barcode: 'Barcodes'
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Select QR Code Type
        </label>
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search QR types..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* QR Type Grid */}
      <div className="space-y-6">
        {Object.entries(groupedTypes).map(([category, types]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              {categoryNames[category] || category}
            </h3>
            
            <div className="grid grid-cols-2 gap-2">
              {types.map((type) => (
                <button
                  key={type.id}
                  onClick={() => onTypeChange(type.id)}
                  className={`
                    p-2 rounded-lg border-2 transition-all text-center hover:shadow-md hover:-translate-y-0.5
                    ${currentType === type.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 shadow-md'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  <div className="text-lg mb-1">{type.icon}</div>
                  <div className="text-xs font-semibold truncate">{type.name}</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}