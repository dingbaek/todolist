import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ReminderService from './components/ReminderService'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '个人效能管理',
  description: '个人效能管理 Web App, 带有定时提醒与 AI 周报',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        {/* The ReminderService runs silently in the background */}
        <ReminderService />
        {children}
      </body>
    </html>
  )
}
