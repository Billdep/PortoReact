import { achievements } from '../data/achievements'

const EDUCATION = [
  {
    id: 'edu-1',
    institution: 'SMA Negeri 10 Malang',
    program: 'MIPA — Matematika & Ilmu Pengetahuan Alam',
    period: '2021 – 2024',
    location: 'Malang, East Java',
    description:
      'Completed secondary education in the science track, with an emphasis on mathematics, physics, chemistry, and biology. Active in the computer club and represented the school in regional science olympiad preparation.',
    type: 'school' as const,
  },
  {
    id: 'edu-2',
    institution: 'Binus University',
    program: 'Computer Science — S1',
    period: '2024 – 2028',
    location: 'Jakarta, Indonesia',
    description:
      'Currently pursuing a Bachelor\'s degree in Computer Science. Coursework covers algorithms, data structures, software engineering, databases, and machine learning. Active in the CS student association and various hackathon events.',
    type: 'university' as const,
  },
]

export default function EducationPage() {
  const awards = achievements.filter((a) => a.type === 'award')
  const certs = achievements.filter((a) => a.type === 'certification')

  return (
    <div
      className="pt-40 pb-32 min-h-screen relative z-10"
      style={{ background: '#050505' }}
    >
      <div className="container-site">

        {/* ── Page Title ── */}
        <h1
          className="font-syne font-black uppercase tracking-tighter mb-6"
          style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.95 }}
        >
          <span className="text-stroke-2 text-transparent">Academic</span>
          <br />
          Journey
        </h1>
        <p className="font-manrope text-gray-400 text-xl max-w-2xl mb-24">
          My educational background, achievements, and recognitions gathered through
          years of study and competition.
        </p>

        {/* ── Education Timeline ── */}
        <section className="mb-24">
          <div
            className="flex justify-between items-end mb-16 pb-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
          >
            <h2
              className="font-syne font-bold tracking-tighter"
              style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
            >
              Education
            </h2>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {EDUCATION.map((item) => (
              <div
                key={item.id}
                className="group achievement-row"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span
                        className="font-syne font-bold text-gray-500"
                        style={{ minWidth: '7rem' }}
                      >
                        {item.period}
                      </span>
                      <h3 className="font-syne text-xl md:text-2xl font-bold text-gray-200 group-hover:text-white transition-colors">
                        {item.institution}
                      </h3>
                    </div>
                    <p className="font-manrope text-gray-400 text-sm tracking-widest uppercase mb-3">
                      {item.program}
                    </p>
                    <p className="font-manrope text-gray-400 leading-relaxed max-w-2xl text-sm">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="badge-tech">{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Achievements & Recognition ── */}
        <section className="mb-24">
          <div
            className="flex justify-between items-end mb-16 pb-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
          >
            <h2
              className="font-syne font-bold tracking-tighter"
              style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
            >
              Achievements &{' '}
              <span className="text-stroke-1 text-transparent">Recognition</span>
            </h2>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {awards.length === 0 ? (
              <div className="py-10 text-center text-gray-500 font-manrope">
                No awards listed yet.
              </div>
            ) : (
              awards.map((item) => (
                <div key={item.id} className="group achievement-row">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-syne font-bold text-gray-500">
                          {item.year}
                        </span>
                        <h3 className="font-syne text-xl md:text-2xl font-bold text-gray-200 group-hover:text-white transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <p className="font-manrope text-gray-400 text-xs tracking-widest uppercase mb-3">
                        {item.issuer}
                      </p>
                      {item.description && (
                        <p className="font-manrope text-gray-400 leading-relaxed max-w-2xl text-sm">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-white"
                          style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem' }}
                        >
                          View
                        </a>
                      )}
                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-white btn-white-filled"
                          style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem' }}
                        >
                          Certificate
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* ── Certifications ── */}
        <section>
          <div
            className="flex justify-between items-end mb-16 pb-4"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
          >
            <h2
              className="font-syne font-bold tracking-tighter"
              style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
            >
              Certifications
            </h2>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {certs.length === 0 ? (
              <div className="py-10 text-center text-gray-500 font-manrope">
                No certifications listed yet.
              </div>
            ) : (
              certs.map((item) => (
                <div key={item.id} className="group achievement-row">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-syne font-bold text-gray-500">
                          {item.year}
                        </span>
                        <h3 className="font-syne text-xl md:text-2xl font-bold text-gray-200 group-hover:text-white transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <p className="font-manrope text-gray-400 text-xs tracking-widest uppercase mb-3">
                        {item.issuer}
                      </p>
                      {item.description && (
                        <p className="font-manrope text-gray-400 leading-relaxed max-w-2xl text-sm">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-white"
                          style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem' }}
                        >
                          View
                        </a>
                      )}
                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-white btn-white-filled"
                          style={{ padding: '0.5rem 1.25rem', fontSize: '0.7rem' }}
                        >
                          Certificate
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </div>
  )
}
