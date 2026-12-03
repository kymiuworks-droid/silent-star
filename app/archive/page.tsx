'use client'

import { useState } from 'react'

export default function WorldArchive() {
  const archiveData = [
    {
      id: 'era',
      title: '1. 星落紀元（起源）',
      content: `在遙遠的過去，世界仍處於不斷成長的狀態，
星星並非完全靜止的天體。
大型星穿過大型星穿过懸穹形成眠壤与回海；
小型星則會碎裂，釋放出純粹的星頻。
星频被融入各地或孕育出生命與文化。

而有天出現了星星停止墜落的情況，被稱為「懸滯現象」。
世界停止了成長，卻沒有停止走向死亡的腳步。
這一現象出現後，新的星頻不再誕生，既有星頻逐漸受到壓制，
世界的速度減緩，部分區域的文化活力明顯衰退。
懸滯的成因在當時很長一段時間都未被發現。`
    },
    {
      id: 'geography',
      title: '2. 世界地理結構',
      content: `在懸滯出現以前，並不存在統一的制度和文明。不同區域的眠壤受到不同星頻的滋養，逐漸形成文化聚落。也因此而崇拜星星，將每一次的墜落理解為世界的呼吸。
      
【懸穹】
在地球的關係類似大氣層。
目前因為無數星體停留在墜落過程中，構成了彷彿凝固的天穹。

【眠壤】
在地球的關係類似大地。
由於星星墜落並非死亡，有時會出現心跳般的脈動。

【回海】
在地球的關係類似海洋。
回海裡的水是液態的記憶。深處仍留存回聲，並以某種方式形成潮汐。

【裂隙帶】
這是一個過渡地帶。
由於星頻與懸滯之間的衝突，時空極不穩定，可能出現過去、未來或不同星頻所構成的幻象。

根据受影響的程度，目前的區域劃分為：

【靜默區】
影響最強。
文化趨於完全同質化，星頻幾乎不再出現明顯波動。

【迴聲區】
影響較弱。
星频仍在振動，文化保有較強活力。
具體的邊界如何移動、懸滯如何擴張仍是一個謎。`
    },
    {
      id: 'fragments',
      title: '3. 星頻碎片',
      content: `星频碎片是浓缩的文化火花，也是维持自身频率的重要媒介。

用途包括：
- 在靜默區中幫助持有者維持自身頻率。
- 作為修復破損或喚醒沉睡星頻的媒介。

已確認：
- 角色使用能力會消耗或損傷星頻碎片。
- 碎片受損會影響持有者狀態。
- 損傷可在修復其他星頻間稍微恢復

未證實：
碎片能否被製造？`
    },
    {
      id: 'factions',
      title: '4. 主要勢力與存在',
      content: `各方勢力在博弈中維持著微妙的平衡：

- 靜默中樞：維持懸滯的核心力量。相信靜止會帶來永恆的和平，不是單純的邪惡勢力。

- 星頻行者：保存、修復或喚醒正在消失的星頻。

- 迴聲守望者：保護迴聲區，阻止靜默擴張；與星頻行者合作，但並非完全信任。

- 裂隙商人：交易星頻碎片與遺物，保持相對中立，提供情報與補給。

- 懸滯教團：崇拜懸滯現象，相信一切停止才是真理，可能具有敵對性。

- 半空星靈：懸滯星星的意識投影，狀態不穩定。`
    },
    {
      id: 'abilities',
      title: '5. 星頻行者與能量體系',
      content: `星頻行者是少數能夠攜帶除自身以外的碎片並在靜默區維持自身頻率，以及恢復受壓制星頻的存在。
沒有統一總部或嚴格的制度，而是通過地圖、信號、檔案恢復與靜默區救援等方式鬆散地聯繫。

目前已出現的能力方向：
- 【修復】重新拼合破碎、受壓制的星頻。
- 【喚醒】通過噪聲、震動與切身體驗等方式喚醒沉睡頻率。
- 【記錄】觀察並保存星頻軌跡。
- 【追踪】尋找異常、遺失或具有特殊表現的星頻。`
    },
    {
      id: 'anomaly',
      title: '機密檔案：異常星頻「陽炎」',
      content: `【權限等級：星頻行者 / 高階記錄員可見】

這是一個異常活躍的星頻。
它像是不願被凍結，在本應熄滅或靜止的環境中，仍表現出強烈的活性。
它可以短暫突破懸滯的作用，使周圍出現幻象。

陽炎究竟是否擁有自我意識，與懸滯的關係、是否能夠溝通，都尚未得知。
（註：成員黎燈已被其吸引並開始追逐。）`
    }
  ]

  const [activeSection, setActiveSection] = useState('intro')
  const currentContent = archiveData.find(item => item.id === activeSection)

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2a1a4a] text-white">
      
      <div className="stars stars-1"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        
        {/* 1. 只有這裡保留 font-title，讓「世界檔案」變明朝體 */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-200 tracking-widest mb-4 font-title">世界檔案</h1>
          <p className="text-slate-400 tracking-[0.3em] uppercase text-sm">World Archive</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* 2. 左側目錄：完全不用加 font-class */}
          <div className="w-full md:w-1/3 flex flex-col gap-2">
            {archiveData.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`text-left px-6 py-4 rounded-xl transition-all duration-300 border ${
                  activeSection === item.id
                    ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                <span className="text-sm tracking-wider">{item.title}</span>
              </button>
            ))}
          </div>

          {/* 3. 右側內容：完全不用加 font-class */}
          <div className="w-full md:w-2/3">
            <div className="bg-white/5 border border-indigo-300/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm shadow-2xl min-h-[500px]">
              
              <h2 
                className="text-2xl md:text-3xl font-bold text-indigo-100 mb-8 border-b border-white/10 pb-4"
                style={{ fontFamily: 'var(--font-body), serif' }}
              >
                {currentContent?.title}
              </h2>
              
              <div 
                className="text-slate-300 leading-loose text-base md:text-lg whitespace-pre-wrap"
                style={{ fontFamily: 'var(--font-body), serif' }}
              >
                {currentContent?.content}
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  )
}