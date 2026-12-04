'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
)

export default function Dashboard() {
  const [session, setSession] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [letters, setLetters] = useState<any[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')

  const [talentData, setTalentData] = useState<any>(null)
  const [editName, setEditName] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [editImage, setEditImage] = useState('')
  const [editRole, setEditRole] = useState('')
  const [editRules, setEditRules] = useState('')

  // 社群與時間表狀態 (請確保大小寫與下方完全一致)
  const [editSchedule, setEditSchedule] = useState('')
  const [editYoutube, setEditYoutube] = useState('')
  const [editTwitch, setEditTwitch] = useState('')
  const [editBiliBili, setEditBiliBili] = useState('')
  const [editX, setEditX] = useState('')
  const [editRedNote, setEditRedNote] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) fetchProfileAndData(session.user.id)
      else setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) fetchProfileAndData(session.user.id)
      else { setProfile(null); setLetters([]); setLoading(false); }
    })
    return () => subscription.unsubscribe()
  }, [])

  const fetchProfileAndData = async (userId: string) => {
    setLoading(true)
    const { data: profileData } = await supabase.from('profiles').select('*').eq('id', userId).single()
    
    if (profileData) {
      setProfile(profileData)
      
      if (profileData.talent_id) {
        const { data: tData } = await supabase.from('talents').select('*').eq('id', profileData.talent_id).single()
        if (tData) {
          setTalentData(tData)
          setEditName(tData.name)
          setEditDesc(tData.desc)
          setEditImage(tData.image || '')
          setEditRole(tData.role || '')
          setEditRules(tData.rules ? tData.rules.join('\n') : '')
          
          setEditYoutube(tData.youtube_url || '')
          setEditTwitch(tData.twitch_url || '')
          setEditBiliBili(tData.bilibili_url || '')
          setEditX(tData.x_url || '')
          setEditRedNote(tData.rednote_url || '')
          
          if (tData.schedule) {
            const scheduleText = tData.schedule.map((item: any) => `${item.day}, ${item.time}`).join('\n')
            setEditSchedule(scheduleText)
          }
        }
        const { data: lettersData } = await supabase
          .from('letters')
          .select('*')
          .eq('receiver_id', profileData.talent_id)
          .order('created_at', { ascending: false })
        
        if (lettersData) setLetters(lettersData)
      }
    }
    setLoading(false)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert('登入失敗：' + error.message)
  }

  const handleLogout = async () => await supabase.auth.signOut()

  const handleReply = async (id: string) => {
    if (!replyText.trim()) return
    
    const { error } = await supabase.from('letters').update({ 
      reply_content: replyText, 
      is_replied: true, 
      replied_at: new Date().toISOString() 
    }).eq('id', id)

    if (!error) { 
      setLetters(prevLetters => 
        prevLetters.map(letter => 
          letter.id === id 
            ? { ...letter, is_replied: true, reply_content: replyText } 
            : letter
        )
      )
      setEditingId(null)
      setReplyText('')
    } else {
      alert('回信失敗：' + error.message)
    }
  }

  const handleUpdateTalent = async () => {
    if (!profile?.talent_id) return
    
    const scheduleArray = editSchedule.split('\n').filter(line => line.trim() !== '').map(line => {
      const parts = line.split(',')
      const day = parts[0]?.trim() || ''
      const time = parts[1]?.trim() || '暫定'
      return { day, time }
    })

    const { error } = await supabase.from('talents').update({ 
      name: editName, 
      desc: editDesc,
      image: editImage,
      role: editRole,
      rules: editRules.split('\n').filter(r => r.trim() !== ''),
      schedule: scheduleArray,
      youtube_url: editYoutube,
      twitch_url: editTwitch,
      bilibili_url: editBiliBili, // 👈 確保這裡有加入
      x_url: editX,               // 👈 確保這裡是全小寫 x_url
      rednote_url: editRedNote
    }).eq('id', profile.talent_id)
    
    if (error) alert('保存失敗：' + error.message)
    else alert('資料已更新！')
  }

  if (loading) return <div className="min-h-screen bg-[#0a0e27] flex items-center justify-center text-white">載入中...</div>

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e27] text-white px-6">
        <div className="w-full max-w-md bg-white/5 border border-indigo-300/20 p-8 rounded-2xl backdrop-blur-md shadow-2xl">
          <h1 className="text-3xl font-bold text-indigo-200 mb-2 text-center font-title">成員登入</h1>
          <p className="text-slate-400 text-sm text-center mb-8">進入 SILENT STAR 內部管理系統</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input required type="email" placeholder="電子郵件" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400" />
            <input required type="password" placeholder="密碼" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-400" />
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-lg font-bold transition-colors mt-4">登入</button>
          </form>
          <p className="text-center text-sm text-slate-400 mt-6">
            還沒有帳號？ <Link href="/register" className="text-indigo-400 hover:text-indigo-300">前往註冊</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex justify-between items-center mb-10 border-b border-slate-700 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-indigo-300">控制台</h1>
            <p className="text-sm text-slate-400 mt-1">
              身份：{profile?.role === 'admin' ? '管理員' : '成員'} {talentData ? `(${talentData.name})` : '(未綁定角色)'} | {session.user.email}
            </p>
          </div>
          <button onClick={handleLogout} className="text-sm bg-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors">登出</button>
        </div>

        {!profile?.talent_id ? (
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 text-center">
            <h2 className="text-xl font-bold mb-4 text-slate-300">系統管理員帳號</h2>
            <p className="text-slate-400 mb-6">您目前沒有綁定任何角色，因此無法查看粉絲信件或修改角色資料。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-1">
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 sticky top-6">
                <h2 className="text-lg font-bold mb-4 text-indigo-200">編輯角色資料</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1 text-slate-400">角色名稱</label>
                    <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg" />
                  </div>
                  
                  <div>
                    <label className="block text-sm mb-1 text-slate-400">角色定位</label>
                    <input type="text" value={editRole} onChange={e => setEditRole(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg" />
                  </div>

                  <div>
                    <label className="block text-sm mb-1 text-slate-400">立繪圖片路徑</label>
                    <input type="text" value={editImage} onChange={e => setEditImage(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg" />
                  </div>

                  <div>
                    <label className="block text-sm mb-1 text-slate-400">角色簡介</label>
                    <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg h-32" />
                  </div>

                  {/* 時間表 */}
                  <div>
                    <label className="block text-sm mb-1 text-slate-400">直播時間表（格式：星期, 時間）</label>
                    <textarea 
                      value={editSchedule} 
                      onChange={e => setEditSchedule(e.target.value)} 
                      className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg h-40" 
                      placeholder="星期一, 休息&#10;星期二, 20:00 - 22:00"
                    />
                  </div>

                  {/* 社交連結區塊 */}
                  <div className="border-t border-slate-700 pt-4 mt-4 space-y-3">
                    <h3 className="text-sm font-bold text-indigo-300 mb-2">社群連結設定</h3>
                    
                    <div>
                      <label className="block text-xs mb-1 text-slate-400">YouTube URL</label>
                      <input type="url" value={editYoutube} onChange={e => setEditYoutube(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-sm" />
                    </div>
                    
                    <div>
                      <label className="block text-xs mb-1 text-slate-400">Twitch URL</label>
                      <input type="url" value={editTwitch} onChange={e => setEditTwitch(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-sm" />
                    </div>

                    <div>
                      <label className="block text-xs mb-1 text-slate-400">X (Twitter) URL</label>
                      <input type="url" value={editX} onChange={e => setEditX(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-sm" />
                    </div>

                    <div>
                      <label className="block text-xs mb-1 text-slate-400">BiliBili URL</label>
                      <input type="url" value={editBiliBili} onChange={e => setEditBiliBili(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-sm" />
                    </div>

                    <div>
                      <label className="block text-xs mb-1 text-slate-400">RedNote URL</label>
                      <input type="url" value={editRedNote} onChange={e => setEditRedNote(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-1 text-slate-400">觀看規則（一行一條）</label>
                    <textarea value={editRules} onChange={e => setEditRules(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg h-32" />
                  </div>

                  <button onClick={handleUpdateTalent} className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg text-sm transition-colors mt-4">保存變更</button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold mb-6 text-indigo-200 flex items-center gap-2">
                📬 給我的粉絲信件
              </h2>
              
              <div className="space-y-6">
                {letters.map((letter) => (
                  <div key={letter.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-indigo-300">{letter.sender_name}</h3>
                        <p className="text-xs text-slate-500">{new Date(letter.created_at).toLocaleString()}</p>
                        {letter.sender_email && <p className="text-xs text-slate-500 mt-1">信箱：{letter.sender_email}</p>}
                      </div>
                      {letter.is_replied ? (
                        <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">已回覆</span>
                      ) : (
                        <span className="text-xs bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full border border-yellow-500/30">待回覆</span>
                      )}
                    </div>
                    <p className="text-slate-300 whitespace-pre-wrap mb-6">{letter.content}</p>

                    {letter.is_replied && (
                      <div className="bg-slate-900/50 p-4 rounded-lg border-l-4 border-indigo-500">
                        <p className="text-sm text-indigo-300 mb-1">官方回覆：</p>
                        <p className="text-slate-400 text-sm whitespace-pre-wrap">{letter.reply_content}</p>
                      </div>
                    )}

                    {!letter.is_replied && editingId === letter.id && (
                      <div className="mt-4 space-y-4 bg-slate-900/30 p-4 rounded-lg">
                        <textarea value={replyText} onChange={e => setReplyText(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg text-white h-32 focus:border-indigo-500 focus:outline-none" placeholder="輸入官方回覆..." />
                        <div className="flex gap-3">
                          <button onClick={() => handleReply(letter.id)} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm transition-colors">發送回覆</button>
                          <button onClick={() => { setEditingId(null); setReplyText(''); }} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors">取消</button>
                        </div>
                      </div>
                    )}

                    {!letter.is_replied && editingId !== letter.id && (
                      <button onClick={() => { setEditingId(letter.id); setReplyText(''); }} className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-2">✎ 撰寫回覆</button>
                    )}
                  </div>
                ))}
                
                {letters.length === 0 && (
                  <div className="text-center text-slate-500 py-12 bg-slate-800/50 rounded-xl border border-slate-700 border-dashed">
                    目前還沒有收到任何信件。
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}