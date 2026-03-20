'use client'

import { deleteWorkLog } from '@/app/actions'
import { Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ClientWorkLogItem({ log }: { log: any }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const handleDelete = async () => {
    await deleteWorkLog(log.id)
  }

  return (
    <div className="p-3 bg-white border border-gray-100 rounded-md shadow-sm hover:shadow-md transition-shadow group flex justify-between items-start gap-3">
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-sm font-medium text-gray-800 break-words whitespace-pre-wrap leading-relaxed">
          {log.content}
        </span>
        <span className="text-xs text-gray-400 mt-1">
          {mounted ? new Date(log.createdAt).toLocaleString() : ''}
        </span>
      </div>
      
      <button 
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all p-1"
        aria-label="Delete Log"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
