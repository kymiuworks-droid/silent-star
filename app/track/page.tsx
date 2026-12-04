'use client'
import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)

export default function TrackLetter() {
  const [email, setEmail] = useState('')
  const [letters, setLetters] = useState<any[]>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    const { data, error } = await supabase
      .from('letters')
      .select('*')
      .eq('sender_email', email)
      .eq('is_replied', true) // 只抓有被回覆的
      .order('created_at', { ascending: false })

    if (data) {
      setLetters(data)
      setSearched(true)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold text-indigo-300 mb-8 text-center font-title">查詢星頻回信</h1>
        
        <form onSubmit={handleSearch} className="flex gap-4 mb-12">
          <input 
            required type="email" 
            placeholder="請輸入你寄信時填寫的信箱" 
            value={email} onChange={e => setEmail(e.target.value)}
            className="flex-1 bg-white/10 border border-white/20 p-3 rounded-lg text-white focus:outline-none focus:border-indigo-400" 
          />
          <button type="submit" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-bold">查詢</button>
        </form>

        <div className="space-y-6">
          {searched && letters.length === 0 && (
            <p className="text-center text-slate-500">找不到回信，或許星頻還沒傳達回來。</p>
          )}

          {letters.map(letter => (
            <div key={letter.id} className="bg-white/5 border border-white/10 p-6 rounded-xl">
              <p className="text-xs text-slate-500 mb-2">{new Date(letter.created_at).toLocaleDateString()}</p>
              <p className="text-slate-300 mb-4 whitespace-pre-wrap">你的來信：{letter.content}</p>
              <div className="bg-indigo-500/10 border-l-4 border-indigo-400 p-4 rounded-r-lg">
                <p className="text-sm text-indigo-300 mb-1">官方回覆：</p>
                <p className="text-white whitespace-pre-wrap">{letter.reply_content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}