export const dictionaries = {
  en: {
    title: "Personal Productivity",
    generateReport: "Generate Weekly Report →",
    tasksTitle: "Tasks & Reminders",
    taskPlaceholder: "What needs to be done?",
    addTask: "Add Task",
    pending: "Pending",
    noPending: "No pending tasks. You're all caught up!",
    completed: "Completed",
    workLogsTitle: "Work Logs",
    logPlaceholder: "Log your progress, thoughts, or what you just completed...",
    recordLog: "Record Log",
    noLogs: "No work logs yet. Start typing to keep track of your journey!",
  },
  zh: {
    title: "个人效能",
    generateReport: "生成周报 →",
    tasksTitle: "待办与提醒",
    taskPlaceholder: "今天需要做些啥？",
    addTask: "添加待办",
    pending: "进行中",
    noPending: "没有待办事项啦，一切搞定！",
    completed: "已完成",
    workLogsTitle: "工作日志",
    logPlaceholder: "记录你的进度、想法或刚完成的工作...",
    recordLog: "记一笔",
    noLogs: "还没工作日志。开始打字记录你的旅程吧！",
  }
}
export type Language = keyof typeof dictionaries;
