import SkillMeter from '../components/SkillMeter'

const SKILLS = [
  { label: 'JavaScript', level: 78, category: 'Frontend' },
  { label: 'TypeScript', level: 70, category: 'Frontend' },
  { label: 'React', level: 72, category: 'Frontend' },
  { label: 'Laravel / PHP', level: 68, category: 'Backend' },
  { label: 'HTML / CSS', level: 85, category: 'Frontend' },
  { label: 'MySQL', level: 65, category: 'Database' },
  { label: 'Problem Solving', level: 75, category: 'General' },
  { label: 'Algorithms & DS', level: 60, category: 'CS' },
]

export default function ProfilePage() {
  return (
    <div
      className="pt-40 min-h-screen relative z-10 overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* ── Hero ── */}
      <div className="container-site relative z-20">
        <h1
          className="font-syne font-black uppercase tracking-tighter mb-12"
          style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.95 }}
        >
          Writing{' '}
          <span className="text-stroke-2 text-transparent">code</span>{' '}
          that moves.
        </h1>

        {/* ── Photo + Bio 2-col ── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-8 pb-24"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          {/* Portrait */}
          <div>
            <div
              className="w-full overflow-hidden"
              style={{
                borderRadius: '4px',
                transform: 'rotate(-2deg)',
                transition: 'transform 0.7s ease',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = 'rotate(-2deg)')}
            >
              <img
                src="/profile.jpg"
                alt="Billdep Portrait"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '3/4', objectPosition: 'center top' }}
                onError={(e) => {
                  const t = e.target as HTMLImageElement
                  t.src =
                    '/potrait-billdeva.png'
                }}
              />
            </div>
          </div>

          {/* Bio */}
          <div
            className="flex flex-col justify-center space-y-8 font-manrope font-light"
            style={{ color: '#d1d5db', fontSize: '1.2rem', lineHeight: 1.75 }}
          >
            <p>
              Hello, I'm Billdep. A Web Developer and Computer Science student at
              Binus University, based in Indonesia, with a deep passion for the
              intersection between design and engineering.
            </p>
            <p>
              I've focused my craft on backend scalability using Laravel and
              frontend immersion using modern JS tools — crafting experiences that
              feel cinematic and perform flawlessly.
            </p>
            <p>
              My philosophy is simple: websites shouldn't be static brochures.
              They should be interactive, memorable experiences that elevate the
              brand they represent.
            </p>

            {/* Quick info */}
            <div
              className="grid grid-cols-2 gap-x-8 gap-y-4 pt-4 font-manrope text-sm"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              {[
                { label: 'Location', value: 'Malang → Jakarta, ID' },
                { label: 'University', value: 'Binus University' },
                { label: 'Major', value: 'Computer Science' },
                { label: 'Status', value: 'Open to Collaborate' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span className="block text-gray-600 uppercase tracking-widest text-xs mb-1">
                    {label}
                  </span>
                  <span className="text-gray-300">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Skills Section ── */}
      <section className="py-24" style={{ background: '#0a0a0a' }}>
        <div className="container-site">
          <div className="flex justify-between items-end mb-16" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem' }}>
            <h2
              className="font-syne font-bold tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              Skills &{' '}
              <span className="text-stroke-1 text-transparent">Expertise</span>
            </h2>
            <span className="font-manrope text-gray-500 text-sm uppercase tracking-widest hidden md:block">
              Proficiency
            </span>
          </div>

          <div className="max-w-3xl">
            <div className="space-y-8">
              {SKILLS.map((skill, idx) => (
                <div
                  key={skill.label}
                  style={{
                    animationDelay: `${idx * 60}ms`,
                  }}
                >
                  <SkillMeter
                    label={skill.label}
                    level={skill.level}
                    category={skill.category}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <section
        className="py-12 overflow-hidden relative"
        style={{ background: '#ffffff', color: '#000000' }}
      >
        <div className="animate-marquee flex items-center gap-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12 flex-shrink-0">
              <span
                className="font-syne font-black uppercase tracking-tighter"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', opacity: 0.2, mixBlendMode: 'difference' }}
              >
                Computer Science Student
              </span>
              <span
                className="w-3 h-3 rounded-full bg-black inline-block flex-shrink-0"
                aria-hidden
              />
              <span
                className="font-syne font-black uppercase tracking-tighter"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                Web Developer
              </span>
              <span
                className="w-3 h-3 rounded-full bg-black inline-block flex-shrink-0"
                aria-hidden
              />
              <span
                className="font-syne font-black uppercase tracking-tighter"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                Laravel Artisan
              </span>
              <span
                className="w-3 h-3 rounded-full bg-black inline-block flex-shrink-0"
                aria-hidden
              />
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
