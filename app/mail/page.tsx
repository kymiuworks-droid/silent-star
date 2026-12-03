'use client'
import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)

export default function SendLetter() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [receiverId, setReceiverId] = useState('1') // 預設收信人為 1 號成員
  const [content, setContent] = useState('')
  const [website, setWebsite] = useState('') // 蜜罐欄位
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 1. 擋機器人
    if (website !== '') return 
    
    // 2. 防呆字數限制
    if (content.length < 10) {
      alert('信件內容太短了，請多寫一點吧！')
      return
    }

    setIsSubmitting(true)
    
    // 3. 寫入資料庫 (包含 receiver_id)
    const { error } = await supabase.from('letters').insert([
      { 
        sender_name: name, 
        sender_email: email, 
        content: content,
        receiver_id: parseInt(receiverId) // 將字串轉為數字寫入
      }
    ])

    if (error) {
      alert('发送失败，请稍后再试。')
      console.error(error)
    } else {
      setIsSuccess(true)
    }
    setIsSubmitting(false)
  }

  // 成功寄出後的畫面
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e27] text-white relative overflow-hidden">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        
        <div className="relative z-10 text-center bg-white/5 border border-indigo-300/20 p-12 rounded-3xl backdrop-blur-md shadow-2xl">
          <div className="text-6xl mb-6">✉️</div>
          <h1 className="text-3xl font-bold text-indigo-300 mb-4 font-title">信件已寄出</h1>
          <p className="text-slate-400 mb-8">已經收到了你的訊息，期待共鳴回覆。</p>
          <button onClick={() => { setIsSuccess(false); setName(''); setEmail(''); setContent('') }} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-full transition-colors font-bold tracking-widest">
            再寫一封
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white flex items-center justify-center py-20 px-6">
      
      {/* 背景星空 */}
      <div className="stars stars-1"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>

      {/* 信封主體 */}
      <div className="relative z-10 w-full max-w-3xl">
        
        {/* 裝飾用：背景的信封封口摺痕 */}
        <div className="absolute top-0 left-0 w-full h-32 bg-indigo-500/10 rounded-t-3xl -z-10" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>

        {/* 信紙內容區 */}
        <div className="bg-[#f4f1ea] text-slate-800 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border border-[#e0dcd3] relative">
          
          {/* 信紙頂部的橫線裝飾 */}
          <div className="h-4 w-full bg-[#dcd6cc]"></div>

          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-bold text-[#3a3a3a] mb-3 font-title">致 你支持的那位</h1>
              <p className="text-[#7a766e] text-sm tracking-widest uppercase">A Letter to Your Star </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              
              {/* 寄件人與收信人資訊 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm text-[#7a766e] mb-2 font-medium">寄件人稱呼</label>
                  <input 
                    required 
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    className="w-full bg-transparent border-b-2 border-[#c5c0b5] p-2 text-[#3a3a3a] focus:outline-none focus:border-indigo-500 transition-colors placeholder-[#a8a397]"
                    placeholder="你的名字..."
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#7a766e] mb-2 font-medium">回信信箱 (選填)</label>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    className="w-full bg-transparent border-b-2 border-[#c5c0b5] p-2 text-[#3a3a3a] focus:outline-none focus:border-indigo-500 transition-colors placeholder-[#a8a397]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#7a766e] mb-2 font-medium">收信人</label>
                  <select 
                    value={receiverId} 
                    onChange={e => setReceiverId(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-[#c5c0b5] p-2 text-[#3a3a3a] focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                  >
                    <option value="1">蘄暮KyMiu</option>
                    <option value="2">黎燈Reitō</option>
                  </select>
                </div>
              </div>

              {/* 信件內容 */}
              <div>
                <label className="block text-sm text-[#7a766e] mb-2 font-medium">想說的話</label>
                <textarea 
                  required 
                  value={content} 
                  onChange={e => setContent(e.target.value)} 
                  className="w-full bg-transparent border-none p-0 text-[#3a3a3a] h-56 focus:outline-none resize-none placeholder-[#a8a397]"
                  placeholder="寫下你想傳遞的訊息..."
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #c5c0b5 31px, #c5c0b5 32px)',
                    lineHeight: '32px',
                    paddingTop: '6px', 
                    backgroundAttachment: 'local',
                    backgroundPosition: '0 0',
                  }}
                />
              </div>

              {/* 蜜罐欄位 (防機器人) */}
              <div className="hidden" aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
              </div>

              {/* 送出按鈕 (封蠟印章) */}
              <div className="flex justify-center pt-6">
                <button 
                  disabled={isSubmitting} 
                  type="submit" 
                  className="group relative flex items-center justify-center w-24 h-24 bg-[#9b2c2c] hover:bg-[#b83838] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50"
                >
                  <div className="absolute inset-1 border border-white/20 rounded-full"></div>
                  <span className="text-sm font-bold tracking-widest text-center leading-tight">
                    {isSubmitting ? '傳遞中' : '寄出'}
                  </span>
                </button>
              </div>
            </form>
          </div>
          
          {/* 信紙右下角的裝飾 (郵票感) */}
          <div className="absolute bottom-6 right-6 w-16 h-20 bg-[#e8e4da] border-2 border-dashed border-[#c5c0b5] flex items-center justify-center opacity-60">
            <span className="text-xs text-[#a8a397] rotate-90">SILENT</span>
          </div>
        </div>
      </div>
    </main>
  )
}