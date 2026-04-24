import { useState } from 'react'
import {
  MessageSquare, Hash, Film, Calendar, ChevronLeft,
  Camera, MonitorPlay, Lightbulb, TrendingUp, Copy, Check,
  Sparkles
} from 'lucide-react'
import ContentCard from '../components/ContentCard'
import CalendarView from '../components/CalendarView'
import type { ContentResponse } from '../api/client'

interface DashboardProps {
  result: ContentResponse
  onReset: () => void
}

type Tab = 'captions' | 'hashtags' | 'titles' | 'calendar'

const toneColors: Record<string, string> = {
  inspirational: 'badge-purple',
  educational: 'badge-cyan',
  entertaining: 'badge-pink',
  promotional: 'badge-amber',
  informational: 'badge-cyan',
  motivational: 'badge-purple',
}

const titleTypeColors: Record<string, string> = {
  'how-to': 'badge-cyan',
  'listicle': 'badge-amber',
  'story': 'badge-pink',
  'educational': 'badge-purple',
  'entertainment': 'badge-green',
}

export default function Dashboard({ result, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('captions')
  const [copiedTip, setCopiedTip] = useState(false)
  const { data, niche, audience, platform } = result

  const tabs: { id: Tab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'captions', label: 'Captions', icon: <MessageSquare size={15} />, count: data.captions.length },
    { id: 'hashtags', label: 'Hashtags', icon: <Hash size={15} />, count: Object.values(data.hashtags).flat().length },
    { id: 'titles', label: 'Titles', icon: <Film size={15} />, count: data.titles.length },
    { id: 'calendar', label: '7-Day Calendar', icon: <Calendar size={15} />, count: data.calendar.length },
  ]

  const allHashtags = [
    ...data.hashtags.high_reach,
    ...data.hashtags.medium_reach,
    ...data.hashtags.niche_specific,
  ].join(' ')

  const copyTip = () => {
    navigator.clipboard.writeText(data.strategy_tip)
    setCopiedTip(true)
    setTimeout(() => setCopiedTip(false), 2000)
  }

  const PlatformIcon = platform === 'Instagram' ? Camera : MonitorPlay
  const platformColor = platform === 'Instagram' ? '#ec4899' : '#ef4444'

  return (
    <div className="min-h-screen px-4 md:px-8 pb-16 relative w-full flex flex-col items-center">
      {/* Background orbs */}
      <div className="orb w-64 h-64 bg-purple-600 top-0 right-0" style={{ opacity: 0.08 }} />
      <div className="orb w-48 h-48 bg-pink-600 bottom-20 left-10" style={{ opacity: 0.06 }} />

      <div className="max-w-[900px] w-full mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-8 mb-12 animate-fade-in-up">
          <div className="flex flex-col items-center gap-5" style={{ paddingTop: "72px" }}>
            <button
              id="back-btn"
              onClick={onReset}
              className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300"
              style={{ color: 'var(--text-secondary)', padding: "4px" }}
            >
              <ChevronLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              New Pack
            </button>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 mb-3 bg-white/[0.03] px-3 py-1 rounded-full border border-white/[0.05]" style={{ padding: "4px" }}>
                <PlatformIcon size={12} style={{ color: platformColor }} />
                <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: platformColor }}>{platform}</span>
                <span className="text-white/10 text-[10px]">|</span>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{audience}</span>
              </div>
              <h1 className="font-black text-3xl md:text-5xl leading-tight uppercase tracking-tighter" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", }}>
                <span className="gradient-text">{niche}</span>
                <br className="md:hidden" />
                <span className="text-white"> Pack</span>
              </h1>
            </div>
          </div>

          {/* Stats centered pill */}
          <div className="grid grid-cols-2 md:flex md:items-center gap-6 md:gap-16 bg-white/[0.02] border border-white/5 rounded-3xl px-8 py-5 md:px-10 md:py-5 backdrop-blur-xl shadow-2xl w-full md:w-auto" style={{ padding: "4px 8px", marginBottom: "12px" }}>
            {tabs.map(t => (
              <div key={t.id} className="flex flex-col items-center">
                <div className="font-black text-xl md:text-3xl gradient-text-purple tracking-tighter">{t.count}</div>
                <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30">{t.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy tip */}
        {data.strategy_tip && (
          <div
            className="glass rounded-[12px] py-[20px] px-[24px] mb-[24px] animate-fade-in-up delay-100 flex items-start gap-3"
            style={{ border: '1px solid rgba(245,158,11,0.2)', borderLeft: '4px solid #f59e0b', boxShadow: '0 4px 20px rgba(245,158,11,0.08)', padding: "8px", marginBottom: "12px" }}
          >
            <div className="p-2 rounded-xl flex-shrink-0" style={{ background: 'rgba(245,158,11,0.1)' }}>
              <Lightbulb size={16} style={{ color: '#fbbf24' }} />
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold mb-1" style={{ color: '#fbbf24' }}>
                Pro Strategy Tip
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {data.strategy_tip}
              </p>
            </div>
            <button onClick={copyTip} className="p-2 rounded-xl hover:bg-white/10 transition-all flex-shrink-0" style={{ color: copiedTip ? '#34d399' : 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.05)' }}>
              {copiedTip ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        )}

        {/* Tabs - Scrollable on mobile without scrollbars */}
        <div className="w-full mb-6 animate-fade-in-up delay-200">
          <div
            className="flex flex-nowrap overflow-x-auto gap-2 p-1.5"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              marginBottom: "12px"
            }}
          >
            {tabs.map(tab => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-[10px] px-[20px] rounded-[8px] text-sm font-semibold whitespace-nowrap transition-all duration-200 border ${activeTab === tab.id ? 'tab-active' : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                  }`}
                style={{ background: activeTab === tab.id ? undefined : 'var(--bg-card)', minHeight: '42px', whiteSpace: 'nowrap', padding: "4px" }}
              >
                {tab.icon}
                {tab.label}
                {tab.count !== undefined && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-md font-bold"
                    style={{
                      background: activeTab === tab.id ? 'rgba(124,58,237,0.3)' : 'var(--bg-secondary)',
                      color: activeTab === tab.id ? '#c4b5fd' : 'var(--text-muted)',
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="animate-fade-in">
          {/* CAPTIONS */}
          {activeTab === 'captions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
              {data.captions.map((caption, i) => (
                <ContentCard
                  key={i}
                  title={caption.title}
                  badge={{
                    label: caption.tone,
                    variant: (toneColors[caption.tone.toLowerCase()]?.replace('badge-', '') as any) || 'purple',
                  }}
                  copyText={caption.text}
                  delay={i * 80}
                >
                  <p>{caption.text}</p>
                </ContentCard>
              ))}
            </div>
          )}

          {/* HASHTAGS */}
          {activeTab === 'hashtags' && (
            <div className="space-y-4 pb-[32px]">
              {/* Copy all */}
              <div className="flex justify-end">
                <CopyAllButton text={allHashtags} label="Copy All Hashtags" />
              </div>

              {[
                { key: 'high_reach', label: 'High Reach', desc: 'Broad audience, high competition — use for discoverability', tags: data.hashtags.high_reach, color: 'badge-pink', barColor: '#ec4899' },
                { key: 'medium_reach', label: 'Medium Reach', desc: 'Balanced visibility and competition — sweet spot for growth', tags: data.hashtags.medium_reach, color: 'badge-amber', barColor: '#f59e0b' },
                { key: 'niche_specific', label: 'Niche Specific', desc: 'Highly targeted — builds loyal community engagement', tags: data.hashtags.niche_specific, color: 'badge-cyan', barColor: '#06b6d4' },
              ].map(group => (
                <div
                  key={group.key}
                  className="glass rounded-[24px] p-8 mb-6 animate-fade-in-up relative overflow-hidden"
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                    background: 'rgba(22,22,31,0.4)',
                    padding: "12px",
                    marginTop: "12px"
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex flex-col items-start gap-3">
                      <span className={`badge ${group.color} py-1.5 px-4 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm`}>
                        <TrendingUp size={10} className="mr-1.5 inline" />
                        {group.label}
                      </span>
                      <span className="text-[11px] font-medium text-white/40 tracking-wider uppercase">{group.tags.length} TAGS</span>
                    </div>
                    <CopyAllButton text={group.tags.join(' ')} label="Copy" small />
                  </div>
                  <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>{group.desc}</p>
                  <div className="inline-flex gap-[8px] flex-wrap">
                    {group.tags.map(tag => (
                      <HashtagChip key={tag} tag={tag} color={group.barColor} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TITLES */}
          {activeTab === 'titles' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
              {data.titles.map((t, i) => (
                <ContentCard
                  key={i}
                  title={`Title ${i + 1}`}
                  badge={{
                    label: t.type,
                    variant: (titleTypeColors[t.type.toLowerCase()]?.replace('badge-', '') as any) || 'purple',
                  }}
                  copyText={`${t.title}\n\n${t.hook}`}
                  delay={i * 80}
                >
                  <p className="font-[600] text-[16px] mb-2" style={{ color: 'var(--text-primary)' }}>
                    {t.title}
                  </p>
                  <div className="flex items-start gap-2">
                    <Sparkles size={12} className="flex-shrink-0 mt-0.5" style={{ color: '#a78bfa' }} />
                    <p className="text-xs italic leading-[1.6]" style={{ color: 'var(--text-muted)' }}>
                      "{t.hook}"
                    </p>
                  </div>
                </ContentCard>
              ))}
            </div>
          )}

          {/* CALENDAR */}
          {activeTab === 'calendar' && (
            <CalendarView days={data.calendar} platform={platform} />
          )}
        </div>
      </div>
    </div>
  )
}

/* ---- Helper sub-components ---- */

function CopyAllButton({ text, label, small }: { text: string; label: string; small?: boolean }) {
  const [copied, setCopied] = useState(false)
  const handle = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handle}
      className={`flex items-center justify-center gap-2 transition-all duration-300 font-bold uppercase tracking-widest border border-white/5 bg-white/5 hover:bg-white/10 active:scale-95 ${small ? 'px-4 py-2 text-[10px] rounded-xl' : 'px-6 py-3 text-xs rounded-2xl w-full md:w-auto'
        }`}
      style={{ color: copied ? '#34d399' : 'var(--text-secondary)', padding: "4px" }}
    >
      {copied ? <Check size={small ? 12 : 14} /> : <Copy size={small ? 12 : 14} />}
      {copied ? 'Copied!' : label}
    </button>
  )
}

function HashtagChip({ tag, color }: { tag: string; color: string }) {
  const [copied, setCopied] = useState(false)
  const handle = () => {
    navigator.clipboard.writeText(tag)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      onClick={handle}
      className="text-[11px] py-2 px-4 m-1 rounded-full font-bold uppercase tracking-wider transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow-sm"
      style={{
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}25`,
      }}
    >
      {tag}
      {copied && <Check size={10} />}
    </button>
  )
}
