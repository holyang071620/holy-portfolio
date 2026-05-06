export default function Contact() {
  return (
    <section id="contact" className="pt-24">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <p className="font-medium text-indigo-500">Contact</p>
        <h2 className="mt-3 text-4xl font-bold text-slate-900">Let&apos;s build something meaningful.</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">
          Open to opportunities in software, systems, UI/UX, and architecture-focused roles.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["Email", "holyobina@gmail.com"],
            ["Phone", "+63 9XX XXX XXXX"],
            ["LinkedIn", "linkedin.com/in/holyobina"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-lg font-medium text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
