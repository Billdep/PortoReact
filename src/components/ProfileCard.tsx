interface ProfileCardProps {
  name: string
  role: string
  avatarUrl: string
  bio: string
  location?: string
  email?: string
}

export default function ProfileCard({
  name,
  role,
  avatarUrl,
  bio,
  location,
  email,
}: ProfileCardProps) {
  return (
    <div className="card-glass p-8 flex flex-col items-center text-center gap-5">
      {/* Avatar */}
      <div className="relative">
        <div className="w-36 h-36 rounded-2xl overflow-hidden ring-4 ring-primary-600/30">
          <img
            src={avatarUrl}
            alt={`${name} avatar`}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6175f4&color=fff&size=144&bold=true`
            }}
          />
        </div>
        {/* Status dot */}
        <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-dark-800" />
      </div>

      {/* Info */}
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">{name}</h2>
        <p className="text-sm font-medium px-3 py-1 rounded-full inline-block"
           style={{
             background: 'linear-gradient(135deg, #6175f422, #8b5cf622)',
             border: '1px solid #6175f444',
             color: '#a5bcfc'
           }}>
          {role}
        </p>
      </div>

      {/* Bio */}
      <p className="text-slate-400 text-sm leading-relaxed max-w-xs">{bio}</p>

      {/* Meta */}
      <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-500">
        {location && (
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {location}
          </span>
        )}
        {email && (
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {email}
          </span>
        )}
      </div>
    </div>
  )
}
