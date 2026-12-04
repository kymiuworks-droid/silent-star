import { createClient } from '@supabase/supabase-js'

export const instant = false

async function getTalent(id: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
  
  const { data, error } = await supabase
    .from('talents')
    .select('*')
    .eq('id', id)
    .single()

  // 👇 加上這兩行來除錯
  console.log("網址傳進來的 ID:", id)
  console.log("從資料庫抓到的資料:", data, "錯誤訊息:", error)

  if (error || !data) return null
  return data
}

export default async function TalentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  // 2. 呼叫函式，從資料庫拿資料
  const talent = await getTalent(id)

  // 如果找不到該成員（例如網址亂打），顯示錯誤畫面
  if (!talent) {
    return (
      <main className="relative overflow-hidden min-h-screen bg-[#0a0e27] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-indigo-300 mb-4">404</h1>
          <p className="text-slate-400">找不到該成員的檔案，或許他迷失在了裂隙帶中...</p>
        </div>
      </main>
    )
  }

  // 3. 處理 Supabase 抓下來的 JSON 陣列資料
  const schedule = talent.schedule || []
  const rules = talent.rules || []
  const tags = talent.tags || []
  const color = talent.color || 'rgba(255, 255, 255, 0.1)'
  const image = talent.image || ''

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white">
      
      {/* 背景星空 */}
      <div className="stars stars-1"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        
        {/* 主要內容區：左圖右文 */}
        <div className="bg-white/5 border border-indigo-300/20 rounded-3xl p-8 md:p-12 backdrop-blur-sm shadow-2xl flex flex-col md:flex-row gap-12">
          
          {/* 左側：全身立繪 */}
          <div className="w-full md:w-5/12 flex justify-center">
            <div className="w-full max-w-md h-[500px] md:h-[600px] bg-white rounded-2xl flex items-center justify-center overflow-hidden border border-indigo-300/20 relative shadow-lg">
              
              <div 
                className="absolute inset-0 m-auto w-3/4 h-3/4 rounded-full blur-[80px] opacity-50"
                style={{ backgroundColor: color }}
              />

              {image ? (
                <img 
                  src={image} 
                  alt={talent.name} 
                  className="relative z-10 w-full h-full object-contain object-bottom origin-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
                />
              ) : (
                <span className="relative z-10 text-slate-600">暂无立绘</span>
              )}
            </div>
          </div>
          
          {/* 右側：角色介紹 */}
          <div className="w-full md:w-6/12 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="text-5xl md:text-6xl font-bold text-indigo-200 mb-3 tracking-widest">{talent.name}</h1>
              <p className="text-sm text-indigo-400/80 tracking-[0.3em] uppercase mb-4">{talent.role}</p>
              
              {/* 社交連結 */}
              <div className="flex flex-wrap gap-3 mb-6">
                {talent.youtube_url && (
                  <a href={talent.youtube_url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-white bg-white/10 hover:bg-red-500/20 px-4 py-2 rounded-full transition-colors border border-white/10 hover:border-red-500/50">YouTube</a>
                )}
                {talent.twitch_url && (
                  <a href={talent.twitch_url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-white bg-white/10 hover:bg-purple-500/20 px-4 py-2 rounded-full transition-colors border border-white/10 hover:border-purple-500/50">Twitch</a>
                )}
                {talent.x_url && (
                  <a href={talent.twitter_url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-white bg-white/10 hover:bg-slate-500/20 px-4 py-2 rounded-full transition-colors border border-white/10 hover:border-slate-400/50">X (Twitter)</a>
                )}
                {talent.rednote_url && (
                  <a href={talent.rednote_url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-white bg-white/10 hover:bg-red-400/20 px-4 py-2 rounded-full transition-colors border border-white/10 hover:border-red-400/50">Rednote</a>
                )}
                {talent.bilibili_url && (
                  <a href={talent.ig_url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-white bg-white/10 hover:bg-pink-500/20 px-4 py-2 rounded-full transition-colors border border-white/10 hover:border-pink-500/50">Instagram</a>
                )}
              </div>
            </div>
            
            {/* 介紹文字 (注意這裡讀取的是 talent.desc) */}
            <div className="text-slate-300 leading-loose text-base whitespace-pre-wrap border-t border-white/10 pt-6">
              {talent.desc}
            </div>
          </div>
        </div>

        {/* 下層擴充資訊區 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* 左半部：直播時間表 + 觀看規則 */}
          <div className="flex flex-col gap-8">
            
            {/* 直播時間表 */}
            <div className="bg-white/5 border border-indigo-300/20 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
              <h2 className="text-xl font-bold text-indigo-200 mb-6 border-l-4 border-indigo-400 pl-3">直播时间表</h2>
              <div className="space-y-4">
                {schedule.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between items-center border-b border-white/10 pb-2 last:border-0 last:pb-0">
                    <span className="text-slate-300">{item.day}</span>
                    <span className={item.time === '休息' ? 'text-slate-500' : 'text-indigo-300'}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 觀看規則 */}
            <div className="bg-white/5 border border-indigo-300/20 rounded-2xl p-8 backdrop-blur-sm shadow-xl flex-grow">
              <h2 className="text-xl font-bold text-indigo-200 mb-4 border-l-4 border-indigo-400 pl-3">观看规则</h2>
              {/* 改大之後 */}
              <ul className="text-slate-300 text-lg space-y-3 list-disc list-inside marker:text-indigo-400">
                {rules.map((rule: string, index: number) => (
                  <li key={index} className="leading-relaxed">{rule}</li> 
                ))}
              </ul>
            </div>

          </div>

          {/* 右半部：Live2D 與 標籤 */}
          <div className="flex flex-col gap-8">
            
            {/* Live2D 展示區塊 */}
            <div className="bg-white/5 border border-indigo-300/20 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
              <h2 className="text-xl font-bold text-indigo-200 mb-4 border-l-4 border-indigo-400 pl-3">Live2D 展示</h2>
              <div className="w-full aspect-video bg-slate-900/50 rounded-xl flex items-center justify-center border border-white/10">
                <span className="text-slate-500 text-sm">[ 嵌入 {talent.name} 的 Live2D 模型 ]</span>
              </div>
            </div>

            {/* 官方 Tag 列表區塊 */}
            <div className="bg-white/5 border border-indigo-300/20 rounded-2xl p-8 backdrop-blur-sm shadow-xl flex-grow">
              <h2 className="text-xl font-bold text-indigo-200 mb-6 border-l-4 border-indigo-400 pl-3">官方搜尋標籤</h2>
              
              <div className="space-y-6">
                {tags.map((tagGroup: any, index: number) => (
                  <div key={index}>
                    <span className="text-sm text-slate-400 block mb-2">{tagGroup.title}</span>
                    <div className="flex flex-wrap gap-2">
                      {tagGroup.items.map((tag: string, i: number) => (
                        <span key={i} className="text-sm text-slate-200 bg-slate-700/50 px-3 py-1 rounded-md border border-slate-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}