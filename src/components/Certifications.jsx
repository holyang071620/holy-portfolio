import { certifications } from "@/data/portfolio";

export default function Certifications() {
  const institutionCount = new Set(certifications.map((item) => item.issuer)).size;
  const latestYear = certifications.reduce((latest, item) => {
    const match = item.issued.match(/\d{4}/);
    const year = match ? Number(match[0]) : latest;
    return Math.max(latest, year);
  }, 0);

  return (
    <section id="certifications" className="pt-24">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-indigo-600">Certificates & Learning</p>
          <div className="mt-3 h-0.5 w-12 bg-indigo-600" />
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950">Certificates & Learning</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
            Continuously building knowledge across software, systems, design, security, and Web/Mob Development.
          </p>
        </div>

        <div className="grid rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.07)] sm:grid-cols-3">
          <StatCard value={certifications.length} label="Certifications" icon="certificate" />
          <StatCard value={institutionCount} label="Institutions" icon="institution" />
          <StatCard value={latestYear || "N/A"} label="Latest Update" icon="calendar" />
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {certifications.map((certificate) => (
          <CertificateCard key={certificate.title} certificate={certificate} />
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/70 px-6 py-5">
        <p className="text-sm font-semibold text-slate-950">Lifelong Learner</p>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
          Always exploring new technologies and design principles to create meaningful and impactful solutions.
        </p>
      </div>
    </section>
  );
}

function CertificateCard({ certificate }) {
  const content = (
    <>
      <div className="flex items-start gap-5">
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${categoryTone(certificate.category)}`}>
          <CertIcon category={certificate.category} className="h-7 w-7" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">{certificate.type}</p>
          <h3 className="mt-2 text-lg font-bold leading-tight text-slate-950">{certificate.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{certificate.issuer}</p>
        </div>
        {certificate.image && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-indigo-600">
            <ArrowIcon />
          </span>
        )}
      </div>
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-500">Issued on {certificate.issued}</p>
      </div>
    </>
  );

  if (certificate.image) {
    return (
      <a
        href={certificate.image}
        target="_blank"
        rel="noreferrer"
        className="certificate-card rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(79,70,229,0.12)]"
      >
        {content}
      </a>
    );
  }

  return <article className="certificate-card rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">{content}</article>;
}

function StatCard({ value, label, icon }) {
  return (
    <div className="flex items-center justify-center gap-4 border-slate-200 py-3 sm:border-r sm:last:border-r-0">
      <span className="text-indigo-600">
        <CertIcon category={icon} className="h-7 w-7" />
      </span>
      <div>
        <p className="text-3xl font-bold text-slate-950">{value}</p>
        <p className="mt-1 text-sm text-slate-500">{label}</p>
      </div>
    </div>
  );
}

function categoryTone(category) {
  const tones = {
    Technology: "bg-emerald-50 text-emerald-600",
    Design: "bg-violet-50 text-violet-600",
    Business: "bg-blue-50 text-blue-600",
    Security: "bg-rose-50 text-rose-600",
  };

  return tones[category] || "bg-indigo-50 text-indigo-600";
}

function CertIcon({ category, className }) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
  };

  const paths = {
    Technology: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8" />
        <path d="M8 13h3" />
        <path d="M14 13l2 2-2 2" />
      </>
    ),
    Design: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </>
    ),
    Business: (
      <>
        <path d="M4 21h16" />
        <path d="M6 21V7l6-4 6 4v14" />
        <path d="M9 10h6" />
        <path d="M9 14h6" />
      </>
    ),
    Security: (
      <>
        <path d="M12 3l7 3v5c0 4.6-2.9 8.8-7 10-4.1-1.2-7-5.4-7-10V6l7-3z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </>
    ),
    certificate: (
      <>
        <path d="M6 3h12v10H6z" />
        <path d="M9 17l3-2 3 2v4l-3-2-3 2z" />
        <path d="M9 7h6" />
        <path d="M9 10h4" />
      </>
    ),
    institution: (
      <>
        <path d="M3 10l9-6 9 6" />
        <path d="M5 10h14v10H5z" />
        <path d="M8 20v-7" />
        <path d="M12 20v-7" />
        <path d="M16 20v-7" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M4 10h16" />
      </>
    ),
  };

  return <svg {...common}>{paths[category] || paths.certificate}</svg>;
}

function ArrowIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}
