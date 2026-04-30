export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative w-full flex flex-col overflow-hidden"
      style={{ background: '#020202', paddingTop: '8rem', minHeight: '60vh' }}
    >
      <div className="container-site flex-grow flex flex-col justify-between">

        {/* CTA + Contact */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full mt-8 md:mt-16"
        >
          <div>
            <h3 className="font-syne text-3xl md:text-5xl font-bold mb-6 text-white">
              Let's craft the next big thing.
            </h3>
            <a
              href="https://wa.me/6281334513002"
              target="_blank"
              rel="noreferrer"
              className="btn-white"
            >
              Start a Project
            </a>
          </div>

          <div className="flex flex-col md:items-end justify-center space-y-3">
            <a
              href="mailto:Billdevagosti22@gmail.com"
              className="text-lg text-gray-400 hover:text-white transition-colors font-manrope"
            >
              Billdevagosti22@gmail.com
            </a>
            <a
              href="https://wa.me/6281334513002"
              className="text-lg text-gray-400 hover:text-white transition-colors font-manrope"
            >
              +62 813-3451-3002
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="w-full flex flex-col sm:flex-row justify-between items-end pb-8 mt-20"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem' }}
        >
          <span className="text-xs text-gray-500 tracking-widest uppercase font-manrope">
            © {year} Billdep. All rights reserved.
          </span>
          <div className="flex gap-6 mt-4 sm:mt-0">
            {[
              { label: 'Profile', to: '/' },
              { label: 'Works', to: '/projects' },
              { label: 'Education', to: '/education' },
            ].map(({ label, to }) => (
              <a
                key={to}
                href={to}
                className="text-xs text-gray-500 hover:text-white transition-colors tracking-widest uppercase font-manrope"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Huge background text */}
      <div
        className="w-full flex justify-center items-end leading-none pointer-events-none select-none"
        style={{ marginTop: 'auto' }}
      >
        <h2
          className="font-syne font-black tracking-tighter text-stroke-1 text-transparent uppercase"
          style={{
            fontSize: 'clamp(4rem, 20vw, 18rem)',
            opacity: 0.12,
            lineHeight: 0.85,
            mixBlendMode: 'screen',
          }}
        >
          BILLDEP
        </h2>
      </div>
    </footer>
  )
}
