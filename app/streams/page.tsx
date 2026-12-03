'use client'

import { useState } from 'react'

export default function StreamsAndEvents() {
  // 管理回放分頁的狀態 ('bilibili', 'twitch', 'youtube')
  const [vodTab, setVodTab] = useState('youtube')

  // 近期預告假資料
  const upcomingStreams = [
    {
      id: 1,
      title: '深夜雜談',
      talent: '蘄暮',
      date: '2027-05-20',
      time: '21:00',
      platform: 'Bilibili',
      platformColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      status: 'upcoming',
      url: '#',
    },
    {
      id: 2,
      title: '黎燈的甜食大挑戰！',
      talent: '黎燈',
      date: '2027-05-22',
      time: '20:00',
      platform: 'Twitch',
      platformColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      status: 'upcoming',
      url: '#',
    },
    {
      id: 3,
      title: '特別活動',
      talent: '全體成員',
      date: '2027-06-01',
      time: '19:00',
      platform: 'Bilibili',
      platformColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      status: 'upcoming',
      url: '#',
    }
  ]

  // 歷史回放假資料 (用於分頁展示)
  const vodData: Record<string, any[]> = {
    youtube: [
      { id: 1, title: '【初配信】初次參上', talent: '蘄暮' },
      { id: 2, title: '【雜談】聊聊秘密', talent: '黎燈' },
    ],
    twitch: [
      { id: 3, title: '【遊戲】生存的100種方法', talent: '黎燈' },
    ],
    bilibili: [
      { id: 4, title: '【精華】恐怖故事大賽', talent: '全體成員' },
    ]
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white">
      
      {/* 背景星空 */}
      <div className="stars stars-1"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        
        {/* 頁面標題 */}
        <div className="text-center mb-16">
          <h1 
            className="text-4xl md:text-5xl font-bold text-indigo-200 tracking-widest mb-4"
            style={{ fontFamily: 'var(--font-title), serif' }}
          >
            直播與活動
          </h1>
          <p className="text-slate-400 tracking-[0.3em] uppercase text-sm">Stream & Events</p>
        </div>

        {/* 近期直播與活動區塊 */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold text-slate-200 mb-8 border-l-4 border-indigo-400 pl-4">
            近期預告
          </h2>

          <div className="flex flex-col gap-4">
            {upcomingStreams.map((stream) => (
              <div 
                key={stream.id}
                className="bg-white/5 border border-indigo-300/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-lg hover:border-indigo-400/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* 左側：日期與時間 */}
                <div className="flex items-center gap-6 md:w-1/4 shrink-0">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-indigo-300">{stream.date.split('-')[2]}</div>
                    <div className="text-xs text-slate-400 uppercase">{stream.date.split('-')[1]}月</div>
                  </div>
                  <div className="h-10 w-px bg-white/20"></div>
                  <div className="text-sm text-slate-300 font-medium">{stream.time}</div>
                </div>

                {/* 中間：標題與成員 */}
                <div className="md:w-2/4">
                  <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-3">{stream.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="text-indigo-300 bg-indigo-500/20 px-3 py-1 rounded-md">{stream.talent}</span>
                    <span className={`px-3 py-1 rounded-md border ${stream.platformColor}`}>
                      {stream.platform}
                    </span>
                  </div>
                </div>

                {/* 右側：狀態按鈕 */}
                <div className="md:w-1/4 flex md:justify-end shrink-0">
                  {stream.status === 'upcoming' && (
                    <a href={stream.url} className="px-6 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full text-sm transition-colors shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                      等待開播
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 直播回放區塊 */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-l-4 border-indigo-400 pl-4">
            <h2 className="text-2xl font-bold text-slate-200">歷史回放</h2>
            
            {/* 平台切換 Tab */}
            <div className="flex gap-2 mt-4 md:mt-0">
              <button 
                onClick={() => setVodTab('youtube')}
                className={`px-4 py-2 rounded-lg text-sm transition-colors border ${vodTab === 'youtube' ? 'bg-red-500/20 text-red-300 border-red-500/50' : 'bg-white/5 text-slate-400 border-transparent hover:bg-white/10'}`}
              >
                YouTube
              </button>
              <button 
                onClick={() => setVodTab('twitch')}
                className={`px-4 py-2 rounded-lg text-sm transition-colors border ${vodTab === 'twitch' ? 'bg-purple-500/20 text-purple-300 border-purple-500/50' : 'bg-white/5 text-slate-400 border-transparent hover:bg-white/10'}`}
              >
                Twitch
              </button>
              <button 
                onClick={() => setVodTab('bilibili')}
                className={`px-4 py-2 rounded-lg text-sm transition-colors border ${vodTab === 'bilibili' ? 'bg-pink-500/20 text-pink-300 border-pink-500/50' : 'bg-white/5 text-slate-400 border-transparent hover:bg-white/10'}`}
              >
                Bilibili
              </button>
            </div>
          </div>

          {/* 影片網格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vodData[vodTab].map((vod) => (
              <div key={vod.id} className="group cursor-pointer">
                {/* 影片縮圖佔位 */}
                <div className="bg-slate-800/50 border border-white/5 rounded-xl overflow-hidden aspect-video flex items-center justify-center group-hover:border-indigo-400/50 transition-colors mb-3 relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                  <span className="relative z-10 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                    ▶
                  </span>
                </div>
                {/* 影片資訊 */}
                <h3 className="text-sm font-bold text-slate-200 line-clamp-2 group-hover:text-indigo-300 transition-colors">
                  {vod.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2">{vod.talent}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  )
}
