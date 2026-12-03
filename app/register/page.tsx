'use client'
import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)

// 設定你的專屬邀請碼
const INVITE_CODE = 'SILENTSTAR2027' 

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // 驗證邀請碼
    if (inviteCode !== INVITE_CODE) {
      alert('邀請碼錯誤！請聯絡管理員取得正確的邀請碼。')
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })

    if (error) {
      alert('註冊失敗：' + error.message)
    } else {
      alert('註冊成功！請前往登入頁面登入。')
      router.push('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0e27] text-white px-6">
      <div className="w-full max-w-md bg-white/5 border border-indigo-300/20 p-8 rounded-2xl backdrop-blur-md shadow-2xl">
        <h1 className="text-3xl font-bold text-indigo-200 mb-2 text-center font-title">成員註冊</h1>
        <p className="text-slate-400 text-sm text-center mb-8">加入 SILENT STAR 內部管理系統</p>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1">電子郵件</label>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400" />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">密碼 (至少 6 碼)</label>
            <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400" />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">專屬邀請碼</label>
            <input required type="text" value={inviteCode} onChange={e => setInviteCode(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400" placeholder="請輸入管理員提供的邀請碼" />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-lg font-bold transition-colors mt-4 disabled:opacity-50">
            {loading ? '註冊中...' : '註冊帳號'}
          </button>
        </form>
        
        <p className="text-center text-sm text-slate-400 mt-6">
          已經有帳號了？ <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300">前往登入</Link>
        </p>
      </div>
    </div>
  )
}