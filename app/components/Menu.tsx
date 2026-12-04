'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { name: '首頁 Home', path: '/' },
    { name: '成員檔案 Talents', path: '/talents/1' },
    { name: '世界檔案 Archive', path: '/archive' }, // 這裡已經建好了
    { name: '直播與活動 Stream', path: '/streams' },
    { name: '官方商店 Shop', path: '/shop' },
    { name: '致靜星的信 Letters', path: '/mail' },
    { name: '查詢回信 Track', path: '/track' },
  ]

  return (
    <>
      {/* 左上角的懸浮按鈕 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 flex items-center justify-center w-12 h-12 bg-white/10 border border-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all shadow-lg"
        aria-label="開啟選單"
      >
        {/* 漢堡圖示 (三條線) */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      {/* 背景遮罩 (點擊可以關閉選單) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 滑出的選單面板 */}
      <div 
        className={`fixed top-0 left-0 h-full w-72 bg-[#0a0e27]/95 border-r border-white/10 backdrop-blur-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-8 pt-24">
          <h2 className="text-3xl font-bold text-indigo-200 mb-8 tracking-widest">
            MENU
          </h2>
          <nav className="flex flex-col gap-6">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsOpen(false)} // 點擊後自動關閉選單
                className="text-lg text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-3"
              >
                <span className="w-2 h-2 bg-indigo-500 rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
