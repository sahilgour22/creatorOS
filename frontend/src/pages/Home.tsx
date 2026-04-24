import { useState } from 'react'
import { Sparkles, Camera, MonitorPlay, Users, Layers, ArrowRight } from 'lucide-react'
import type { ContentRequest } from '../api/client'

interface HomeProps {
  onGenerate: (req: ContentRequest) => void
  isLoading: boolean
}

const niches = [
  'Fitness & Wellness', 'Food & Cooking', 'Personal Finance',
  'Tech & Gadgets', 'Travel & Adventure', 'Fashion & Style',
  'Mental Health', 'Business & Entrepreneurship', 'Gaming',
  'Beauty & Skincare', 'Home Decor', 'Photography',
]

const audiences = [
  'Gen Z (18–24)', 'Millennials (25–35)', 'Busy Professionals',
  'Parents & Families', 'Students', 'Small Business Owners',
  'Fitness Enthusiasts', 'Tech Savvy Users', 'Creative Professionals',
]

export default function Home({ onGenerate, isLoading }: HomeProps) {
  const [niche, setNiche] = useState('')
  const [customNiche, setCustomNiche] = useState('')
  const [audience, setAudience] = useState('')
  const [customAudience, setCustomAudience] = useState('')
  const [platform, setPlatform] = useState<'Instagram' | 'YouTube'>('Instagram')

  const finalNiche = niche === 'custom' ? customNiche : niche
  const finalAudience = audience === 'custom' ? customAudience : audience
  const canSubmit = finalNiche.trim() && finalAudience.trim() && !isLoading

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    onGenerate({ niche: finalNiche, audience: finalAudience, platform })
  }

  return (
    <div className="flex flex-col items-center justify-start relative overflow-hidden w-full min-h-[calc(100vh-76px)] pb-[60px]">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-purple-600 top-[-10%] left-[-10%]" />
      <div className="orb w-80 h-80 bg-pink-600 bottom-[-10%] right-[-5%]" />
      <div className="orb w-64 h-64 bg-cyan-600 top-[40%] right-[10%]" />

      <div className="w-full max-w-[900px] mx-auto px-6 flex flex-col items-center z-10 relative">
        <div className="w-full max-w-[720px] mx-auto flex flex-col items-center pt-8 pb-10 gap-4">

          {/* Heading */}
          <div className="text-center animate-fade-in-up delay-100 flex flex-col items-center gap-[16px] w-full">
            <h1 className="w-full font-black text-center leading-[1.1] tracking-tight text-[clamp(36px,6vw+12px,68px)]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textTransform: "uppercase", padding: "72px 16px 0px 16px" }}>
              Create Content
              <br />
              <span className="gradient-text">That Actually Hits</span>
            </h1>
            <p className="w-full text-lg md:text-xl text-center" style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: "600px", padding: "8px 16px" }}>
              Tell us your niche, audience, and platform — and get AI-crafted captions, hashtags, video titles, and a full 7-day content calendar in seconds.
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center flex-wrap my-[32px] w-full gap-[40px] animate-fade-in-up delay-200">
            {[
              { label: 'Captions', value: '5+' },
              { label: 'Hashtags', value: '15+' },
              { label: 'Titles', value: '5+' },
              { label: 'Day Calendar', value: '7' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold gradient-text-purple">{stat.value}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[720px] mx-auto glass p-[32px] rounded-[16px] animate-fade-in-up delay-300 flex flex-col gap-[20px] text-left"
          style={{ background: 'rgba(22,22,31,0.85)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 24px 48px rgba(0,0,0,0.4)', padding: "8px", margin: "8px 0px" }}
        >
          {/* Platform selector */}
          <div className="flex flex-col">
            <label className="block text-sm font-semibold mb-[8px]" style={{ color: 'var(--text-secondary)', marginBottom: "4px" }}>
              <Layers size={14} className="inline mr-2" />
              Choose Your Platform
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['Instagram', 'YouTube'] as const).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`flex items-center justify-center gap-2.5 py-[14px] px-[24px] rounded-[10px] font-semibold text-sm transition-all duration-200 border ${platform === p
                    ? 'tab-active'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-light)] hover:text-[var(--text-secondary)]'
                    }`}
                  style={{ background: platform === p ? undefined : 'var(--bg-card)', minHeight: '52px' }}
                >
                  {p === 'Instagram' ? (
                    <Camera size={18} className={platform === p ? 'text-pink-400' : ''} />
                  ) : (
                    <MonitorPlay size={18} className={platform === p ? 'text-red-400' : ''} />
                  )}
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Niche */}
          <div className="flex flex-col">
            <label className="block text-sm font-semibold mb-[8px]" style={{ color: 'var(--text-secondary)' }}>
              <Sparkles size={14} className="inline mr-2" />
              Your Niche / Content Topic
            </label>
            <select
              value={niche}
              onChange={e => setNiche(e.target.value)}
              className="w-full rounded-[10px] py-[12px] px-[16px] text-sm font-medium outline-none transition-all duration-200"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: niche ? 'var(--text-primary)' : 'var(--text-muted)',
                lineHeight: '1.5',
                marginTop: "4px"
              }}
            >
              <option value="">Select a niche...</option>
              {niches.map(n => <option key={n} value={n}>{n}</option>)}
              <option value="custom">✏️ Type my own...</option>
            </select>
            {niche === 'custom' && (
              <input
                type="text"
                placeholder="e.g. Sustainable Living, Crypto Trading..."
                value={customNiche}
                onChange={e => setCustomNiche(e.target.value)}
                className="w-full rounded-[10px] py-[12px] px-[16px] mt-[20px] text-sm outline-none transition-all duration-200 animate-fade-in"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)',
                  marginTop: "4px"
                }}
              />
            )}
          </div>

          {/* Audience */}
          <div className="flex flex-col">
            <label className="block text-sm font-semibold mb-[8px]" style={{ color: 'var(--text-secondary)' }}>
              <Users size={14} className="inline mr-2" />
              Target Audience
            </label>
            <select
              value={audience}
              onChange={e => setAudience(e.target.value)}
              className="w-full rounded-[10px] py-[12px] px-[16px] text-sm font-medium outline-none transition-all duration-200"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                color: audience ? 'var(--text-primary)' : 'var(--text-muted)',
                lineHeight: '1.5',
                marginTop: "4px"
              }}
            >
              <option value="">Select your audience...</option>
              {audiences.map(a => <option key={a} value={a}>{a}</option>)}
              <option value="custom">✏️ Describe my own...</option>
            </select>
            {audience === 'custom' && (
              <input
                type="text"
                placeholder="e.g. Women aged 30-45 interested in mindfulness..."
                value={customAudience}
                onChange={e => setCustomAudience(e.target.value)}
                className="w-full rounded-[10px] py-[12px] px-[16px] mt-[20px] text-sm outline-none transition-all duration-200 animate-fade-in"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)',
                }}
              />
            )}
          </div>

          {/* Submit */}
          <button
            id="generate-btn"
            type="submit"
            disabled={!canSubmit}
            className="btn-primary w-full mt-[16px] p-[16px] rounded-[12px] flex items-center justify-center gap-2 text-base relative z-10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
            style={{ minHeight: '56px', fontSize: '16px', letterSpacing: '0.01em' }}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating your content pack...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Content Pack
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Feature hints */}
        <div className="mt-[32px] pb-[40px] flex flex-wrap justify-center gap-[12px] animate-fade-in-up delay-500 w-full" style={{ marginBottom: "8px" }}>
          {['✨ AI Captions', '# Smart Hashtags', '🎬 Video Titles', '📅 7-Day Calendar'].map(f => (
            <span key={f} className="text-xs px-3 py-1.5 rounded-lg" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: "4px" }}>
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
