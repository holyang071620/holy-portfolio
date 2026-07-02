"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const responsibilities = [
  "Led project planning, system architecture, and mobile/web implementation",
  "Built Firebase Phone Auth with OTP verification and alert fallback support",
  "Designed Firestore data structure and security rules for sensitive emergency data",
  "Integrated Google Maps GPS tracking, Safe Route guidance, and Danger Zone detection",
  "Implemented Haversine-based responder prioritization and FCM alert delivery",
  "Built admin tools for SOS monitoring, users, danger zones, and incident reports",
];

const highlights = [
  ["Mobile / Web App", "phone"],
  ["Real-time System", "bolt"],
  ["Cloud Security", "cloud"],
  ["Location Intelligence", "pin"],
];

export default function TrackMeSafeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-3 rounded-2xl bg-[linear-gradient(135deg,#22c55e,#d9f43c,#facc15)] px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_45px_rgba(217,244,60,0.20)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(217,244,60,0.30)] active:translate-y-0 active:scale-95"
      >
        View Project Showcase
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/75 px-4 py-6 backdrop-blur-xl"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-[1.75rem] border border-slate-700/80 bg-[#020817] text-white shadow-[0_30px_120px_rgba(0,0,0,0.42)] ring-1 ring-emerald-400/20 animate-[assistant-in_180ms_ease-out]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(34,197,94,0.13),transparent_30%),radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.16),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.42),rgba(2,8,23,0.08))]" />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xl text-slate-200 shadow-lg backdrop-blur-xl transition hover:bg-white/15 hover:text-white"
              aria-label="Close Track Me Safe case study"
            >
              &times;
            </button>

            <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.35fr_0.85fr] lg:p-12">
              <div className="min-w-0">
                <div className="flex flex-wrap gap-3">
                  <Badge tone="emerald" icon="cap">Capstone Showcase</Badge>
                  <Badge tone="indigo" icon="trophy">Awarded 2026</Badge>
                </div>

                <h2 className="mt-8 text-5xl font-bold tracking-tight text-white lg:text-6xl">TrackMeSafe</h2>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">
                  A real-time emergency alert system for verified users, protected location data, safe-route guidance, and
                  responder coordination.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {highlights.map(([label, icon]) => (
                    <div key={label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                      <span className="text-emerald-300">
                        <ModalIcon name={icon} className="h-5 w-5" />
                      </span>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-9 overflow-hidden rounded-2xl border border-emerald-400/30 bg-black shadow-[0_26px_80px_rgba(0,0,0,0.42),0_0_0_1px_rgba(16,185,129,0.10)]">
                  <video className="aspect-video w-full object-cover" src="/media/track-me-safe-demo.mp4" controls preload="metadata" />
                </div>

                <div className="mt-7 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/12 text-emerald-300">
                    <ModalIcon name="award" className="h-6 w-6" />
                  </span>
                  <p className="text-sm leading-relaxed text-slate-200">
                    Showcase video created and edited by <span className="font-semibold text-emerald-300">Holy Obina.</span>
                  </p>
                </div>
              </div>

              <aside className="self-start rounded-3xl border border-white/10 bg-slate-900/55 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl lg:p-7">
                <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-5">
                  <Image
                    src="/images/trackmesafe-logo.svg"
                    alt="TrackMeSafe logo"
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-3xl border border-white/10 bg-slate-950 object-cover shadow-lg"
                  />

                  <SectionTitle className="mt-7">Recognition</SectionTitle>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    Best Capstone Project for BS Information Technology at TIP Manila and 2nd Place Overall in the TIP
                    Institution-Wide Capstone Competition 2026.
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <SectionTitle>Role & Responsibilities</SectionTitle>
                  <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                    <p className="text-sm font-semibold leading-relaxed text-emerald-300">
                      Project Lead &bull; Cloud Security &bull; Mobile/Web App &bull; Real-time Architecture
                    </p>
                  </div>

                  <ul className="mt-5 divide-y divide-white/10 text-sm leading-7 text-slate-300">
                    {responsibilities.map((item) => (
                      <li key={item} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-emerald-300">
                          <ModalIcon name="check" className="h-5 w-5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Badge({ children, icon, tone }) {
  const toneClass =
    tone === "emerald"
      ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-200"
      : "border-indigo-300/25 bg-indigo-400/12 text-indigo-100";

  return (
    <p className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide ${toneClass}`}>
      <ModalIcon name={icon} className="h-4 w-4" />
      {children}
    </p>
  );
}

function SectionTitle({ children, className = "" }) {
  return (
    <div className={className}>
      <h3 className="text-2xl font-bold tracking-tight text-white">{children}</h3>
      <div className="mt-3 h-0.5 w-7 rounded-full bg-emerald-300" />
    </div>
  );
}

function ModalIcon({ name, className = "h-5 w-5" }) {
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
    cap: (
      <>
        <path d="M22 10L12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
        <path d="M5 5H3v2a3 3 0 0 0 4 2.8" />
        <path d="M19 5h2v2a3 3 0 0 1-4 2.8" />
      </>
    ),
    phone: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
    cloud: (
      <>
        <path d="M17.5 19H8a5 5 0 1 1 1.2-9.85A6 6 0 0 1 20 12.5 3.5 3.5 0 0 1 17.5 19z" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-5.1 6-11a6 6 0 0 0-12 0c0 5.9 6 11 6 11z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5" />
        <path d="M10 8l1.4 1.4L14 6.8" />
      </>
    ),
    check: <path d="M20 6L9 17l-5-5" />,
  };

  return <svg {...common}>{paths[name]}</svg>;
}
