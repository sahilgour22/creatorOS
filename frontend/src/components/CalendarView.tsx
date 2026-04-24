import { Clock, Hash, Play, Image, FileText, Video } from 'lucide-react'
import type { CalendarDay } from '../api/client'

interface CalendarViewProps {
  days: CalendarDay[]
  platform: string
}

const contentTypeIcon: Record<string, React.ReactNode> = {
  Reel: <Play size={12} />,
  Post: <Image size={12} />,
  Story: <FileText size={12} />,
  Video: <Video size={12} />,
  Short: <Play size={12} />,
  Carousel: <Image size={12} />,
}

const contentTypeColor: Record<string, string> = {
  Reel: 'badge-pink',
  Post: 'badge-purple',
  Story: 'badge-cyan',
  Video: 'badge-amber',
  Short: 'badge-green',
  Carousel: 'badge-purple',
}

const dayColors = [
  'from-purple-600/20 to-violet-600/10',
  'from-pink-600/20 to-rose-600/10',
  'from-cyan-600/20 to-blue-600/10',
  'from-amber-600/20 to-orange-600/10',
  'from-green-600/20 to-emerald-600/10',
  'from-indigo-600/20 to-purple-600/10',
  'from-rose-600/20 to-pink-600/10',
]

export default function CalendarView({ days, platform }: CalendarViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[14px] pb-[32px]">
      {days.map((day, i) => {
        const cType = day.content_type || 'Post'
        const colorClass = contentTypeColor[cType] || 'badge-purple'
        const icon = contentTypeIcon[cType] || <FileText size={12} />

        return (
          <div
            key={day.day}
            className={`card-hover rounded-[16px] p-[20px] animate-fade-in-up relative overflow-hidden`}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              animationDelay: `${i * 80}ms`,
              animationFillMode: 'both',
              padding: "12px"
            }}
          >
            {/* Gradient top stripe */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${dayColors[i % dayColors.length]}`} />

            {/* Day header */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{day.day}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{day.date_label}</div>
              </div>
              <span className={`badge ${colorClass} flex items-center gap-1`}>
                {icon}
                {cType}
              </span>
            </div>

            {/* Topic */}
            <h4 className="font-semibold text-sm mb-2 leading-snug" style={{ color: 'var(--text-primary)' }}>
              {day.topic}
            </h4>

            {/* Caption preview */}
            <p className="text-xs leading-relaxed mb-3 line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
              {day.caption_preview}
            </p>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {day.hashtags.slice(0, 3).map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(124,58,237,0.1)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.2)' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Best time */}
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Clock size={11} />
              <span>Best time: <span style={{ color: '#fbbf24' }}>{day.best_time}</span></span>
            </div>
          </div>
        )
      })}

      {/* Legend card */}
      <div
        className="rounded-2xl p-5 flex flex-col justify-center items-center text-center"
        style={{ background: 'rgba(124,58,237,0.05)', border: '1px dashed var(--border)' }}
      >
        <Hash size={24} className="mb-2" style={{ color: 'var(--text-muted)' }} />
        <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
          7-Day {platform} Strategy
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Consistent posting builds algorithm trust and audience loyalty.
        </p>
      </div>
    </div>
  )
}
