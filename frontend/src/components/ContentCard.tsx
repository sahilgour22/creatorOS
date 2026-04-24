import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface ContentCardProps {
  title: string
  children: React.ReactNode
  badge?: { label: string; variant: 'purple' | 'pink' | 'cyan' | 'amber' | 'green' }
  copyText?: string
  delay?: number
}

export default function ContentCard({ title, children, badge, copyText, delay = 0 }: ContentCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (!copyText) return
    navigator.clipboard.writeText(copyText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="card-hover glass rounded-[24px] p-6 md:p-8 animate-fade-in-up relative overflow-hidden group/card"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'both',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        minHeight: '200px',
        background: 'rgba(22,22,31,0.4)',
        width: '100%',
        padding: "12px"
      }}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-4 gap-4">
          <div className="flex flex-col items-start gap-3">
            {badge && (
              <span className={`badge badge-${badge.variant} py-1 px-3 text-[9px] md:text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm`}>
                {badge.label}
              </span>
            )}
            <h3 className="font-bold text-base md:text-[18px] leading-tight tracking-tight pr-10" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h3>
          </div>
          {copyText && (
            <button
              onClick={handleCopy}
              className="absolute top-5 right-5 md:top-6 md:right-6 p-2 transition-all duration-300 hover:bg-white/10 hover:scale-110 active:scale-95"
              style={{
                color: copied ? '#34d399' : 'var(--text-muted)',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.05)'
              }}
              title="Copy to clipboard"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          )}
        </div>
        <div className="flex-1 opacity-90 group-hover/card:opacity-100 transition-opacity text-[13px] md:text-sm leading-[1.7]" style={{ color: 'var(--text-secondary)' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
