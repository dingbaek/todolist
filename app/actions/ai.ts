'use server'

import prisma from '@/lib/prisma'
import OpenAI from 'openai'

export async function generateWeeklyReport() {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return { error: '未配置 GEMINI_API_KEY，请在根目录的 .env.local 中添加您的 Key。' }
    }

    const client = new OpenAI({
      apiKey: apiKey,
      baseURL: process.env.GEMINI_BASE_URL || 'https://api.openai.com/v1',
    })

    // 计算过去7天时间
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    // 获取过去7天的完成代办和日志
    const [tasks, logs] = await Promise.all([
      prisma.task.findMany({
        where: {
          isCompleted: true,
          createdAt: { gte: sevenDaysAgo }
        }
      }),
      prisma.workLog.findMany({
        where: {
          createdAt: { gte: sevenDaysAgo }
        }
      })
    ])

    if (tasks.length === 0 && logs.length === 0) {
      return { content: '您本周还没有任何标记完成的待办事项或工作日志记录。赶快去 Dashboard 记录一下再来生成吧！' }
    }

    const prompt = `
你是一个专业的效能管理和 OKR 分析助手。请根据以下用户在过去七天中完成的【待办事项】和【工作日志】，自动生成一份结构化、排版精美、可量化的周报，并评估用户本周的工作表现。

【本周完成的待办事项】：
${tasks.map((t, index) => `${index + 1}. ${t.content}`).join('\n')}

【本周工作日志记录】：
${logs.map((l, index) => `${index + 1}. [${l.createdAt.toLocaleString()}] ${l.content}`).join('\n')}

请用清晰的排版进行归纳总结，输出应包含但不限于以下几点：
1. 💡 本周工作摘要（一句话简述本周核心精力投入方向）
2. 🎯 核心产出与完成情况归因（将零散的日志与待办组合成逻辑条理的任务块）
3. 📈 效能评估与针对性建议（夸奖出众点，对后续进行微弱指引）

直接输出正文，不要有无关的打招呼寒暄。
`

    const completion = await client.chat.completions.create({
      model: 'gemini-3.1-pro-low',
      messages: [{ role: 'user', content: prompt }]
    })

    const text = completion.choices[0]?.message?.content || ''

    return { content: text }
  } catch (error: any) {
    console.error('AI Report Error:', error)
    return { error: error.message || '生成周报时发生未知错误，请检查网络或 API Key 设置。' }
  }
}
