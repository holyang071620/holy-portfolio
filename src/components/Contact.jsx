import Image from "next/image";

export default function Contact() {
  const contactActions = [
    ["Email Me", "mailto:obinakelle@gmail.com", "border-orange-200 bg-[linear-gradient(135deg,#fff7ed,#ffe4e6)] text-orange-700 shadow-[0_14px_35px_rgba(249,115,22,0.14)] hover:border-orange-300 hover:shadow-[0_18px_45px_rgba(249,115,22,0.22)]"],
    ["Viber", "viber://chat?number=%2B639000000000", "border-violet-300/40 bg-[linear-gradient(135deg,#7c3aed,#a855f7)] text-white shadow-[0_14px_35px_rgba(124,58,237,0.24)] hover:border-violet-200 hover:shadow-[0_18px_45px_rgba(124,58,237,0.34)]"],
  ];

  return (
    <section id="contact" className="pt-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.09)] sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.08),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.08),_transparent_30%)]" />
        <div className="contact-ambient absolute inset-0 opacity-80" />
        <div className="contact-shimmer absolute left-0 top-0 h-px w-full" />
        <svg
          className="contact-flow-line pointer-events-none absolute inset-x-0 top-12 h-72 w-full text-violet-500/20"
          viewBox="0 0 1200 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M34 184C158 112 251 113 356 158C450 198 530 204 628 142C742 71 846 51 963 99C1048 134 1105 131 1166 87"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="relative grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
          <div className="mx-auto w-full max-w-[280px] lg:mx-0 lg:justify-self-start">
            <div className="contact-portrait-glow relative mx-auto flex h-52 w-52 items-end justify-center overflow-hidden rounded-full border border-white bg-[radial-gradient(circle_at_30%_20%,#eef2ff,#f5f3ff_48%,#eef4ff_100%)] shadow-[0_24px_70px_rgba(79,70,229,0.20)]">
              <div className="contact-photo-ring absolute inset-0 rounded-full" />
              <div className="absolute inset-4 rounded-full bg-[linear-gradient(135deg,rgba(99,102,241,0.16),rgba(168,85,247,0.14))]" />
              <Image
                src="/media/holy-profile.png"
                alt="Holy Twinkle Obina"
                width={260}
                height={260}
                className="relative z-10 h-56 w-56 object-contain object-bottom"
              />
            </div>
            <div className="mt-4 rounded-2xl border border-indigo-100 bg-white/80 px-4 py-3 text-center shadow-[0_16px_40px_rgba(79,70,229,0.08)] backdrop-blur">
              <p className="text-sm font-semibold text-slate-900">Holy Twinkle Obina</p>
              <p className="mt-1 text-xs font-medium text-indigo-500">Aspiring Solutions Architect</p>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <p className="font-medium text-indigo-500">Contact</p>
            <h2 className="mt-3 text-4xl font-bold text-slate-900 lg:text-5xl">Let&apos;s build something meaningful.</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600 lg:mx-0">
              Open to opportunities in software, systems, UI/UX, and architecture-focused roles.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {contactActions.map(([label, href, className]) => (
                <a
                  key={label}
                  href={href}
                  className={`rounded-full border px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${className}`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="relative mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Email", "obinakelle@gmail.com"],
            ["Phone", "+63 9XX XXX XXXX"],
            ["LinkedIn", "linkedin.com/in/holyobina"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-lg font-medium text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
