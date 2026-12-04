import Link from 'next/link'

import { createClient } from '@supabase/supabase-js'

import { cacheLife } from 'next/cache' // 可选，用来控制缓存时长

async function getStreams() {
  'use cache' // 👈 关键：告诉 Next.js 缓存这个查询结果
  // cacheLife('minutes') // 可选：不写就用默认缓存时间
  
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
  const { data, error } = await supabase
    .from('streams')
    .select('*')
    .order('created_at', { ascending: false })
  return { streams: data, error }
}

export default async function Home() {
  const { streams, error } = await getStreams()
    .from('streams')
    .select('*')
    .order('created_at', { ascending: false })

  return (
<main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white">
  
  {/* 加入三層會閃爍的星星 */}
  <div className="stars stars-1"></div>
  <div className="stars stars-2"></div>
  <div className="stars stars-3"></div>

  {/* 你的主要內容，一定要加上 z-10 浮在星星上面 */}
  <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        
        {/* 標題區 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold tracking-widest bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(165,180,252,0.5)]">
            SILENT STAR <span className="font-title text-8xl ml-6">靜星</span>
          </h1>
          <p className="mt-4 text-slate-400 text-sm tracking-widest">
            連接觀眾与世界的線上空间
          </p>
        </div>

        {/* 最新公告区块 */}
<section className="mb-16">
  <h2 className="text-xl font-semibold text-slate-200 mb-6 border-l-4 border-indigo-400 pl-3">
    最新公告
  </h2>
  <div className="bg-white/5 border border-indigo-300/20 rounded-xl p-6 backdrop-blur-sm">
    <h3 className="text-lg text-indigo-200 mb-2">SILENT STAR 官方网站正式上线</h3>
    <p className="text-sm text-slate-400">感謝各位的支持，大门已经開启。更多功能敬請期待。</p>
  </div>
</section>

        {/* 成員展示區 */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold text-slate-200 mb-10 border-l-4 border-indigo-400 pl-3">
            成員檔案
          </h2>
          
          {/* 改成兩欄，拉大間距 (gap-16)，並讓整體置中 (max-w-3xl mx-auto) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-3xl mx-auto">
            
            {/* 第一個成員 */}
            <Link href="/talents/1" className="block group">
              <div className="bg-white/5 border border-indigo-300/20 rounded-xl p-6 text-center backdrop-blur-sm hover:border-indigo-400/50 transition-colors group-hover:scale-105 transform duration-300">
              <img src="/kymiu3.png" 
                  alt="蘄暮" 
                  className="w-full h-96 object-cover object-top rounded-lg mb-6" 
                />
                <h3 className="text-xl text-slate-100 font-medium">蘄暮 KyMiu</h3>
                <p className="text-sm text-slate-400 mt-2">記錄與修復者</p>
              </div>
            </Link>

            {/* 第二個成員 */}
            <Link href="/talents/2" className="block group">
              <div className="bg-white/5 border border-indigo-300/20 rounded-xl p-6 text-center backdrop-blur-sm hover:border-indigo-400/50 transition-colors group-hover:scale-105 transform duration-300">
                <img src="/reitoo2.webp" 
                  alt="黎燈" 
                  className="w-full h-96 object-cover object-top rounded-lg mb-6" 
                />
                <h3 className="text-xl text-slate-100 font-medium">黎燈 Reitō</h3>
                <p className="text-sm text-slate-400 mt-2">追踪與修復者</p>
              </div>
            </Link>

          </div>
        </section>

      </div>
    </main>
  )
}