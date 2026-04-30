import React from 'react'

export interface EducationItem {
  id: string
  institution: string
  program: string
  period: string
  description: string
  location?: string
  type: 'school' | 'university'
}

interface EducationTimelineProps {
  items: EducationItem[]
}

const ICONS: Record<EducationItem['type'], React.ReactNode> = {
  school: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  ),
  university: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
}

export default function EducationTimeline({ items }: EducationTimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-primary-600/60 via-primary-600/30 to-transparent" />

      <div className="space-y-8">
        {items.map((item, idx) => (
          <div key={item.id} className="relative flex gap-6 group animate-slide-up"
               style={{ animationDelay: `${idx * 100}ms` }}>
            {/* Icon dot */}
            <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center
                            border border-primary-600/40 text-primary-400 group-hover:text-primary-300
                            group-hover:border-primary-500/60 transition-all duration-300"
                 style={{ background: 'rgba(97,117,244,0.12)' }}>
              {ICONS[item.type]}
            </div>

            {/* Content card */}
            <div className="flex-1 card-glass p-6 group-hover:border-primary-600/20 transition-all duration-300">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">{item.institution}</h3>
                  <p className="text-primary-400 text-sm font-medium mt-0.5">{item.program}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="tag-badge">{item.period}</span>
                  {item.location && (
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
