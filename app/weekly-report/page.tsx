'use client'

import { useState } from 'react'
import { generateWeeklyReport } from '../actions/ai'
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function WeeklyReportPage() {
  const [report, setReport] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    setLoading(true)
    setError('')
    setReport('')
    
    try {
      const res = await generateWeeklyReport()
      if (res.error) {
        setError(res.error)
      } else if (res.content) {
        setReport(res.content)
      }
    } catch (e: any) {
      setError(e.message || '生成报告时连接已断开，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        
        <header className="flex justify-between items-center mb-4">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
            <ArrowLeft size={18} />
            <span className="font-medium text-sm">返回 Dashboard</span>
          </Link>
          <div className="flex items-center gap-2 text-purple-700 font-medium bg-purple-50 px-4 py-2 rounded-full border border-purple-200 shadow-sm">
            <Sparkles size={16} />
            AI 周报智能生成
          </div>
        </header>

        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-gray-100">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2 tracking-tight">为您生成本周工作总结</h1>
              <p className="text-gray-500 text-sm">Gemini AI 将根据您过去 7 天完成的系统待办事项和录入的工作日志，为您自动归纳表现与产出。</p>
            </div>
            
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-white transition-all shadow-sm shrink-0
                ${loading ? 'bg-purple-300 cursor-not-allowed' : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 hover:shadow-md hover:scale-[1.02]'}`}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>深度分析构建中...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>一键生成周报</span>
                </>
              )}
            </button>
          </div>

          <div className="flex-1 rounded-xl bg-gray-50 p-6 md:p-8 border border-gray-200 relative overflow-hidden group">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-4 font-medium shadow-sm">
                ❌ {error}
              </div>
            )}
            
            {!report && !error && !loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-4 p-6">
                <div className="p-4 bg-white rounded-full shadow-sm">
                  <Sparkles size={40} className="text-purple-300" />
                </div>
                <p className="text-lg font-medium text-gray-600">点击上方按钮，开始生成属于您的周报</p>
                <div className="text-xs text-gray-400 max-w-sm text-center tracking-wide leading-relaxed bg-white/60 p-3 rounded-lg border border-gray-100">
                  <p>💡 需要在项目根目录中新建 <b>.env.local</b> 文件</p>
                  <p>并配置您的 <b>GEMINI_API_KEY="..."</b></p>
                </div>
              </div>
            )}

            {loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-purple-500 gap-5 bg-white/50 backdrop-blur-sm z-10 rounded-xl">
                <Loader2 size={48} className="animate-spin opacity-90" />
                <p className="animate-pulse font-medium tracking-wide">Gemini 模型正在翻阅您的全量记录...</p>
              </div>
            )}

            {report && (
              <div className="prose prose-purple prose-p:text-gray-600 prose-headings:text-gray-800 prose-li:text-gray-600 prose-strong:text-gray-900 max-w-none w-full pb-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {report}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </section>

      </div>
    </main>
  )
}
