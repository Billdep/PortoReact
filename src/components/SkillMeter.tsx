import { useEffect, useRef, useState } from 'react'

interface SkillMeterProps {
  label: string
  level: number   // 0–100
  category?: string
}

export default function SkillMeter({ label, level, category }: SkillMeterProps) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-baseline mb-2">
        <div className="flex items-center gap-3">
          <span className="font-syne font-bold text-sm text-white">
            {label}
          </span>
          {category && (
            <span className="font-manrope text-gray-600 text-xs tracking-widest uppercase">
              {category}
            </span>
          )}
        </div>
        <span className="font-manrope text-gray-500 text-xs tabular-nums">
          {level}%
        </span>
      </div>

      {/* Track */}
      <div className="skill-track rounded-none">
        <div
          className="skill-fill"
          style={{ width: animated ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}
