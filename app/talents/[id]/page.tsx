import Link from 'next/link'

export default async function TalentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // 這裡定義了每個成員的專屬資料
  const talentData: Record<string, { 
    name: string; 
    role: string; 
    desc: string; 
    image: string; 
    color: string;
    schedule: { day: string; time: string }[];
    rules: string[];
    tags: { title: string; items: string[] }[];
  }> = {
    '1': { 
      name: '蘄暮 KyMiu', 
      role: '記錄與修復者', 
      desc: '「蘄暮」之名，象徵著黃昏中肆意生存的小草。\n\n擁有極高天賦，擅長透過特製機械重新拼合受損的星頻。\n因為不擅長應對社交與勢力糾葛，選擇在裂隙帶邊緣建立了一座小型牧場過生活。\n\n最初是因為牧場裡的生物需要能量，在某次誤打誤撞成功修復星頻後，便展現出驚人的上手速度。\n但修復失敗會劇烈影響個人狀態，這時牧場裡的生物會圍繞著她，成為她最溫柔的庇護所。\n\n目前在地球正在努力適應生活中，對某些事物會有極強的好奇心。', 
      image: '/kymiu2.png',
      color: 'rgba(167, 139, 250, 0.4)',
      schedule: [
        { day: '星期一', time: '暫定' },
        { day: '星期二', time: '暫定' },
        { day: '星期三', time: '暫定' },
        { day: '星期四', time: '暫定' },
        { day: '星期五', time: '暫定' },
        { day: '星期六', time: '暫定' },
        { day: '星期日', time: '暫定' },
      ],
      rules: [
        '未成年請勿抖內。',
        '本人不會夢向營業和CP言論',
        '非常歡迎二創，請勿AI訓練和洗稿。',
        '請勿提及任何對立的引戰內容。',
        '請不要在其他人的直播間提到我',
      ],
      tags: [
        { title: '綜合討論', items: ['#蘄暮KyMiu'] },
        { title: '直播相關', items: ['#暮名蘄妙'] },
        { title: '視頻切片', items: ['#蘄思暮想'] },
        { title: '單人Fanart', items: ['#蘄蹟展覽'] },
        { title: '多人Fanart', items: ['#靜星檔案'] }
      ]
    },
    '2': { 
      name: '黎燈 Reitō', 
      role: '追踪與修復者', 
      desc: '「黎燈」之名，象徵著懸滯紀元中尚未熄滅的微光。\n\n致力於尋找並修復衰弱星頻，比起終結懸滯現象的理想，更在意眼前那些仍有一線生機、仍能被挽救的事物。\n即使無法阻止世界走向靜默，也不意味將會任由一切消逝。這是在漫長時光中，始終堅持的信仰。', 
      image: '/reitoo.webp',
      color: 'rgba(251, 146, 60, 0.4)',
      schedule: [
        { day: '星期一', time: '暫定' },
        { day: '星期二', time: '暫定' },
        { day: '星期三', time: '暫定' },
        { day: '星期四', time: '暫定' },
        { day: '星期五', time: '暫定' },
        { day: '星期六', time: '暫定' },
        { day: '星期日', time: '暫定' },
      ],
      rules: [
        '未成年請勿抖內。',
        '本人不會夢向營業和CP言論',
        '非常歡迎二創，請勿AI訓練和洗稿。',
        '請勿提及任何對立的引戰內容。',
        '請不要在其他人的直播間提到我',
      ],
      tags: [
        { title: '綜合討論', items: ['#暫定'] },
        { title: '直播相關', items: ['#黎燈巡行中'] },
        { title: '視頻切片', items: ['#暫定'] },
        { title: '單人Fanart', items: ['#黎燈顯影'] },
        { title: '多人Fanart', items: ['#靜星檔案'] }
      ]
    },
  }

  const talent = talentData[id] || { 
    name: '未知成员', 
    role: '未知', 
    desc: '这个成员似乎迷失在了裂隙带中，没有留下任何资料...', 
    image: '',
    color: 'rgba(255, 255, 255, 0.1)',
    schedule: [],
    rules: [],
    tags: []
  }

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
                style={{ backgroundColor: talent.color }}
              />

              {talent.image ? (
                <img 
                  src={talent.image} 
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
              <div className="flex gap-4 mb-6">
                <a href="#" className="text-sm text-slate-300 hover:text-white bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">YouTube</a>
                <a href="#" className="text-sm text-slate-300 hover:text-white bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">Bilibili</a>
                <a href="#" className="text-sm text-slate-300 hover:text-white bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">Twitch</a>
                <a href="#" className="text-sm text-slate-300 hover:text-white bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">RedNote</a>
                <a href="#" className="text-sm text-slate-300 hover:text-white bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">X</a>
              </div>
            </div>
            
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
              <h2 className="text-xl font-bold text-indigo-200 mb-6 border-l-4 border-indigo-400 pl-3">直播時間表</h2>
              <div className="space-y-4">
                {/* 動態讀取成員的時間表 */}
                {talent.schedule.map((item, index) => (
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
              <h2 className="text-xl font-bold text-indigo-200 mb-4 border-l-4 border-indigo-400 pl-3">觀看規則</h2>
              <ul className="text-slate-300 text-sm space-y-2 list-disc list-inside marker:text-indigo-400">
                {talent.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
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
                {talent.tags.map((tagGroup, index) => (
                  <div key={index}>
                    <span className="text-sm text-slate-400 block mb-2">{tagGroup.title}</span>
                    <div className="flex flex-wrap gap-2">
                      {tagGroup.items.map((tag, i) => (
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