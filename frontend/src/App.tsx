import { useState } from 'react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { generateContent } from './api/client'
import type { ContentRequest, ContentResponse } from './api/client'
import { Sparkles, Cpu } from 'lucide-react'

type AppState = 'home' | 'loading' | 'dashboard' | 'error'

export default function App() {
  const [appState, setAppState] = useState<AppState>('home')
  const [result, setResult] = useState<ContentResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadingMsg, setLoadingMsg] = useState('')

  const loadingMessages = [
    'Analyzing your niche...',
    'Crafting killer captions...',
    'Researching top hashtags...',
    'Writing scroll-stopping titles...',
    'Building your content calendar...',
    'Polishing your content pack...',
  ]

  const handleGenerate = async (req: ContentRequest) => {
    setAppState('loading')
    setError(null)

    let msgIdx = 0
    setLoadingMsg(loadingMessages[0])
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % loadingMessages.length
      setLoadingMsg(loadingMessages[msgIdx])
    }, 2000)

    try {
      const data = await generateContent(req)
      clearInterval(interval)
      setResult(data)
      setAppState('dashboard')
    } catch (err: any) {
      clearInterval(interval)
      const msg = err?.response?.data?.detail || err?.message || 'Something went wrong. Please try again.'
      setError(msg)
      setAppState('error')
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
    setAppState('home')
  }

  return (
    <div className="min-h-screen relative" style={{ background: 'var(--bg-primary)' }}>
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300"
        style={{
          padding: '12px 16px',
          paddingInline: 'clamp(16px, 5vw, 32px)',
          background: 'rgba(10, 10, 15, 0.45)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)'
        }}
      >
        <div className="flex items-center gap-3 cursor-pointer group" onClick={handleReset}>
          <div
            className="p-2 rounded-[10px] transition-transform duration-300 group-hover:scale-105 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
              boxShadow: '0 4px 16px rgba(124, 58, 237, 0.3)'
            }}
          >
            <Cpu size={20} className="text-white" />
          </div>
          <span className="font-black text-[22px] tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Creator<span className="gradient-text">OS</span>
          </span>
        </div>

        <div
          className="flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300 hover:bg-white/5 cursor-default"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: "4px" }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{
              background: appState === 'dashboard' || appState === 'home' ? '#34d399' : '#f59e0b',
              boxShadow: appState === 'dashboard' || appState === 'home' ? '0 0 12px rgba(52, 211, 153, 0.8)' : '0 0 12px rgba(245, 158, 11, 0.8)'
            }}
          />
          <span className="text-sm font-semibold tracking-wide hidden sm:block" style={{ color: 'var(--text-secondary)' }}>
            {appState === 'dashboard' ? 'System ready' : appState === 'loading' ? 'Processing...' : 'System online'}
          </span>
        </div>
      </nav>

      {/* Main content */}
      <main className="pt-24 md:pt-32">
        {(appState === 'home' || appState === 'loading' || appState === 'error') && (
          <Home onGenerate={handleGenerate} isLoading={appState === 'loading'} />
        )}

        {appState === 'loading' && (
          <div className="fixed inset-0 z-40 flex items-center justify-center" style={{ background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(12px)' }}>
            <div className="text-center animate-fade-in">
              {/* Spinning ring */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div
                  className="absolute inset-0 rounded-full animate-spin-slow"
                  style={{ border: '2px solid transparent', borderTopColor: '#7c3aed', borderRightColor: '#ec4899' }}
                />
                <div className="absolute inset-3 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-card)' }}>
                  <Sparkles size={20} style={{ color: '#a78bfa' }} className="animate-float" />
                </div>
              </div>
              <div className="font-semibold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                {loadingMsg}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Gemini AI is crafting your content pack
              </div>
              {/* Progress dots */}
              <div className="flex justify-center gap-1.5 mt-4">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ background: '#7c3aed', animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {appState === 'error' && error && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
            <div
              className="glass rounded-xl px-5 py-3 flex items-center gap-3"
              style={{ border: '1px solid rgba(239,68,68,0.3)', maxWidth: '90vw' }}
            >
              <span className="text-red-400 text-sm font-medium">⚠️ {error}</span>
              <button onClick={handleReset} className="text-xs" style={{ color: 'var(--text-muted)' }}>Dismiss</button>
            </div>
          </div>
        )}

        {appState === 'dashboard' && result && (
          <Dashboard result={result} onReset={handleReset} />
        )}
      </main>
    </div>
  )
}
