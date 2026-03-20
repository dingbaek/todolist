'use client'

import { useEffect, useState } from 'react'
import { setLanguage } from '../actions/i18n'
import { Language } from '../dictionaries'

export default function LanguageSwitcher({ currentLang }: { currentLang: Language }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // 如果没有本地语言cookie且处于客户端态，则检测浏览器语言并设置
    if (!document.cookie.includes('NEXT_LOCALE=')) {
      const browserLang = navigator.language.startsWith('zh') ? 'zh' : 'en'
      if (browserLang !== currentLang) {
        handleLanguageChange(browserLang)
      }
    }
  }, [currentLang])

  const handleLanguageChange = async (lang: Language) => {
    await setLanguage(lang)
    window.location.reload()
  }

  if (!mounted) {
    return <div className="w-16 h-8 bg-gray-100 rounded-lg animate-pulse"></div> // Skeleton loading
  }

  return (
    <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
          currentLang === 'en'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => handleLanguageChange('zh')}
        className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
          currentLang === 'zh'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        中
      </button>
    </div>
  )
}
