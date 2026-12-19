import { useState } from 'react'

interface BulkActionsProps {
  selectedItems: string[]
  onAction: (action: string, items: string[]) => void
  availableActions: { id: string; label: string; icon: string }[]
}

export default function BulkActions({ selectedItems, onAction, availableActions }: BulkActionsProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (selectedItems.length === 0) {
    return null
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-4">
        <span className="text-sm font-medium text-gray-900 dark:text-white">
          {selectedItems.length} selected
        </span>
        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />
        <div className="flex gap-2">
          {availableActions.map((action) => (
            <button
              key={action.id}
              onClick={() => { onAction(action.id, selectedItems); setIsOpen(false) }}
              className="flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              <span>{action.icon}</span>
              {action.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => onAction('clear', [])}
          className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          aria-label="Clear selection"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
