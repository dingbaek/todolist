'use client'

import { useEffect, useRef } from 'react'
import { getTasks } from '@/app/actions'

export default function ReminderService() {
  const notifiedTasks = useRef<Set<string>>(new Set())

  useEffect(() => {
    // Request browser notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }

    const checkReminders = async () => {
      if (!('Notification' in window) || Notification.permission !== 'granted') return

      try {
        // Fetch all tasks from server action
        const tasks = await getTasks()
        const now = new Date()

        tasks.forEach(task => {
          // If the task is pending and has a reminder time
          if (!task.isCompleted && task.remindTime) {
            const remindTime = new Date(task.remindTime)
            
            // Check if the current time is past the remind time 
            // AND we haven't notified the user about this task yet this session
            if (now >= remindTime && !notifiedTasks.current.has(task.id)) {
              new Notification('Task Reminder ⏰', {
                body: task.content,
                icon: '/favicon.ico'
              })
              // Mark as notified in memory to prevent spam
              notifiedTasks.current.add(task.id)
            }
          }
        })
      } catch (error) {
        console.error('Failed to check reminders:', error)
      }
    }

    // Check once immediately, then poll every 60 seconds
    checkReminders()
    const intervalId = setInterval(checkReminders, 60000)

    return () => clearInterval(intervalId)
  }, [])

  // This is a logic-only component, it doesn't render any UI
  return null
}
