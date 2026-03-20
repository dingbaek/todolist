'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// Tasks Actions
export async function getTasks() {
  return await prisma.task.findMany({
    orderBy: { createdAt: 'desc' }
  })
}

export async function addTask(formData: FormData) {
  const content = formData.get('content') as string
  const remindTimeStr = formData.get('remindTime') as string

  if (!content) return { error: 'Content is required' }

  let remindTime: Date | null = null
  if (remindTimeStr) {
    remindTime = new Date(remindTimeStr)
  }

  await prisma.task.create({
    data: {
      content,
      remindTime
    }
  })

  revalidatePath('/')
  return { success: true }
}

export async function toggleTask(id: string, isCompleted: boolean) {
  await prisma.task.update({
    where: { id },
    data: { isCompleted }
  })
  revalidatePath('/')
}

export async function deleteTask(id: string) {
  await prisma.task.delete({
    where: { id }
  })
  revalidatePath('/')
}

// WorkLogs Actions
export async function getWorkLogs() {
  return await prisma.workLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50 // Limit to recent logs
  })
}

export async function addWorkLog(formData: FormData) {
  const content = formData.get('content') as string

  if (!content) return { error: 'Content is required' }

  await prisma.workLog.create({
    data: { content }
  })

  revalidatePath('/')
  return { success: true }
}

export async function deleteWorkLog(id: string) {
  await prisma.workLog.delete({
    where: { id }
  })
  revalidatePath('/')
}
