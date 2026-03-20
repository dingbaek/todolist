'use client'

import { toggleTask, deleteTask } from '@/app/actions'
import { Check, Trash2, Clock } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ClientTaskItem({ task }: { task: any }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const handleToggle = async () => {
    await toggleTask(task.id, !task.isCompleted)
  }

  const handleDelete = async () => {
    await deleteTask(task.id)
  }

  const isOverdue = task.remindTime && new Date(task.remindTime) < new Date() && !task.isCompleted

  return (
    <div className={`p-4 rounded-lg border ${task.isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-blue-100 shadow-sm'} flex items-center justify-between gap-4 transition-all hover:shadow-md`}>
      <div className="flex items-center gap-3 flex-1 overflow-hidden">
        <button 
          onClick={handleToggle}
          className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
            ${task.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-blue-500'}`}
        >
          {task.isCompleted && <Check size={14} className="text-white" />}
        </button>
        
        <div className="flex flex-col flex-1 min-w-0">
          <span className={`truncate text-sm md:text-base ${task.isCompleted ? 'text-gray-400 line-through' : 'text-gray-700 font-medium'}`}>
            {task.content}
          </span>
          {task.remindTime && (
            <div className={`flex items-center gap-1 text-xs mt-1 ${isOverdue ? 'text-red-500' : 'text-gray-500'}`}>
              <Clock size={12} />
              <span>{mounted ? new Date(task.remindTime).toLocaleString() : ''}</span>
              {isOverdue && <span className="font-semibold ml-1">(Overdue)</span>}
            </div>
          )}
        </div>
      </div>
      
      <button 
        onClick={handleDelete}
        className="text-gray-400 hover:text-red-500 transition-colors p-2"
        aria-label="Delete Task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
