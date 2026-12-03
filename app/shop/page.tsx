import Link from 'next/link'

export default function OfficialShop() {
  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white flex items-center justify-center">
      
      {/* 背景星空 */}
      <div className="stars stars-1"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        
        {/* 圖示或裝飾 (這裡用一個簡單的星星符號代替) */}
        <div className="mb-8">
          <span className="text-6xl text-indigo-400/50 animate-pulse">✦</span>
        </div>

        {/* 標題 */}
        <h1 
          className="text-4xl md:text-5xl font-bold text-indigo-200 tracking-widest mb-6"
          style={{ fontFamily: 'var(--font-title), serif' }} // 使用發光明朝體
        >
          官方商店
        </h1>
        
        <p className="text-slate-400 tracking-[0.3em] uppercase text-sm mb-12">
          Official Shop
        </p>

        {/* 玻璃面板內容 */}
        <div className="bg-white/5 border border-indigo-300/20 rounded-3xl p-10 md:p-16 backdrop-blur-sm shadow-2xl">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            即將開放
          </h2>
          <p className="text-slate-300 leading-loose text-lg">
            周邊補給站正在建設中<br />
            敬請期待
          </p>
        </div>

        {/* 返回首頁按鈕 (可選) */}
        <div className="mt-12">
          <Link 
            href="/" 
            className="inline-block px-8 py-3 rounded-full border border-indigo-400/50 text-indigo-300 hover:bg-indigo-500/20 transition-all duration-300 tracking-widest text-sm"
          >
            返回首頁
          </Link>
        </div>

      </div>
    </main>
  )
}