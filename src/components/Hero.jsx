export default function Hero() {
  return (
    <section className="site-hero relative mx-auto max-w-7xl overflow-hidden px-6 pb-20 pt-20 sm:pt-24">
      <div className="pointer-events-none absolute left-0 top-6 h-[360px] w-[280px] opacity-20 sm:h-[430px] sm:w-[340px] md:left-2 md:opacity-25 lg:left-4 lg:top-10 lg:h-[520px] lg:w-[420px] lg:opacity-30">
        <svg className="signature-h" viewBox="0 0 420 520" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            className="signature-h-path"
            d="M78 400C116 364 126 300 119 204C112 104 152 72 181 108C214 149 186 216 132 240C166 225 215 221 253 230C284 237 297 252 294 273C297 209 326 112 363 116C405 121 389 205 351 271C316 333 305 384 333 414"
            stroke="url(#signatureGradient)"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="signatureGradient" x1="78" y1="94" x2="345" y2="414" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818CF8" />
              <stop offset="1" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative z-10">
          <p className="hero-eyebrow mb-4 text-xl font-semibold text-indigo-400">Hello, I&apos;m</p>
          <h1 className="hero-title text-6xl font-bold leading-none tracking-tight text-white lg:text-8xl">Holy Obina</h1>
          <h2 className="hero-subtitle mt-6 bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-3xl font-semibold text-transparent lg:text-5xl">
            Full Stack Developer
          </h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300 sm:text-base">
            Aspiring Solutions Architect
          </p>
          <p className="hero-copy mt-8 max-w-2xl text-xl leading-relaxed text-slate-300">
            I design and build secure, scalable digital solutions across web, mobile, UI/UX, cloud, and AI combining
            technical development with human-centered problem solving.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/20 transition hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="/media/HOLY_OBINA_RESUME.pdf"
              download
              className="download-cv-button rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:border-indigo-400 hover:text-indigo-300"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="relative z-10">
          <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-indigo-500/20 to-violet-500/20 blur-3xl" />
          <div className="hero-info-card relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(2,6,23,0.35)] backdrop-blur-2xl">
            <div className="grid grid-cols-2 gap-4">
              {[
                ["Focus", "Software Development & Solutions Architecture"],
                ["Design", "UI / UX Systems"],
                ["Current Direction", "Cloud, AI & Human-Centered Digital Solutions"],
              ].map(([label, value], index) => (
                <div key={label} className={`rounded-3xl border border-white/10 bg-white/5 p-6 ${index === 2 ? "col-span-2" : ""}`}>
                  <p className="text-sm text-slate-400">{label}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{value}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
