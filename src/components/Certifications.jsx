import { certifications } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section id="certifications" className="pt-24">
      <h2 className="text-4xl font-bold tracking-tight text-slate-900">Certificates & Learning</h2>
      <p className="mt-2 text-xl text-slate-500">Continuous learning across software, systems, and design.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {certifications.map(([title, org, date]) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <p className="text-sm font-medium text-indigo-500">Certification</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 text-slate-500">{org}</p>
            <p className="mt-1 text-sm text-slate-400">{date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
