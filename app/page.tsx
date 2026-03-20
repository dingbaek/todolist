import { getTasks, addTask, getWorkLogs, addWorkLog } from './actions'
import ClientTaskItem from './components/ClientTaskItem'
import ClientWorkLogItem from './components/ClientWorkLogItem'
import { PlusCircle, FileText, CalendarDays } from 'lucide-react'
import { cookies } from 'next/headers'
import { dictionaries, Language } from './dictionaries'
import LanguageSwitcher from './components/LanguageSwitcher'

export const metadata = {
  title: '效能管理 Dashboard',
  description: '个人效能管理工具',
}

export default async function Home() {
  const [tasks, workLogs] = await Promise.all([
    getTasks(),
    getWorkLogs()
  ])

  // Split tasks
  const pendingTasks = tasks.filter(t => !t.isCompleted)
  const completedTasks = tasks.filter(t => t.isCompleted)

  // i18n
  const cookieStore = await cookies()
  const langCookie = cookieStore.get('NEXT_LOCALE')?.value
  // 如果没有 cookie, 服务端默认英文，然后在客户端会自动检测并重定向
  const locale = (langCookie === 'zh' ? 'zh' : 'en') as Language
  const dict = dictionaries[locale]

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-blue-600" size={32} />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-800">
              {dict.title}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLang={locale} />
            <a href="/weekly-report" className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 px-4 py-2 rounded-full transition-colors border border-blue-100">
              {dict.generateReport}
            </a>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Left Column: Tasks */}
          <section className="w-full lg:w-3/5 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
              <span className="bg-blue-100 text-blue-600 p-1.5 rounded-lg">
                <PlusCircle size={20} />
              </span>
              {dict.tasksTitle}
            </h2>

            <form action={addTask} className="flex flex-col md:flex-row gap-3 mb-8">
              <input
                type="text"
                name="content"
                placeholder={dict.taskPlaceholder}
                className="flex-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow bg-gray-50"
                required
              />
              <input
                type="datetime-local"
                name="remindTime"
                className="p-3 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
              >
                {dict.addTask}
              </button>
            </form>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
                  {dict.pending} ({pendingTasks.length})
                </h3>
                {pendingTasks.length === 0 ? (
                  <p className="text-gray-400 text-sm italic px-2 py-4 bg-gray-50 rounded-lg text-center border border-dashed border-gray-200">
                    {dict.noPending}
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {pendingTasks.map(task => (
                      <ClientTaskItem key={task.id} task={task} />
                    ))}
                  </div>
                )}
              </div>

              {completedTasks.length > 0 && (
                <div className="pt-6 border-t border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
                    {dict.completed} ({completedTasks.length})
                  </h3>
                  <div className="flex flex-col gap-2">
                    {completedTasks.map(task => (
                      <ClientTaskItem key={task.id} task={task} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Right Column: WorkLogs */}
          <section className="w-full lg:w-2/5 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
              <span className="bg-purple-100 text-purple-600 p-1.5 rounded-lg">
                <FileText size={20} />
              </span>
              {dict.workLogsTitle}
            </h2>

            <form action={addWorkLog} className="flex flex-col gap-3 mb-6">
              <textarea
                name="content"
                placeholder={dict.logPlaceholder}
                className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow resize-none bg-gray-50 text-sm"
                rows={4}
                required
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors self-end shadow-sm"
              >
                {dict.recordLog}
              </button>
            </form>

            <div className="flex flex-col gap-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              {workLogs.length === 0 ? (
                <p className="text-gray-400 text-sm italic px-2 py-6 bg-gray-50 rounded-lg text-center border border-dashed border-gray-200 mt-2">
                  {dict.noLogs}
                </p>
              ) : (
                workLogs.map(log => (
                  <ClientWorkLogItem key={log.id} log={log} />
                ))
              )}
            </div>
          </section>

        </div>
      </div>
    </main>
  )
}
