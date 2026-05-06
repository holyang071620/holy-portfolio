"use client";

import Image from "next/image";
import { useState } from "react";
import { stackItems } from "@/data/portfolio";

export default function Projects() {
  const [isStackOpen, setIsStackOpen] = useState(false);

  return (
    <section id="projects" className="w-full border-y border-emerald-100 bg-[linear-gradient(180deg,#f7faf8_0%,#eefcf4_48%,#f8fafc_100%)] text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-10 rounded-[2rem] border border-emerald-100 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] lg:grid-cols-[0.78fr_1fr] lg:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Image
              src="/images/trackmesafe-logo.svg"
              alt="TrackMeSafe logo"
              width={112}
              height={112}
              priority
              className="h-28 w-28 shrink-0 rounded-[1.75rem] border border-white bg-slate-950 object-cover shadow-[0_24px_70px_rgba(15,23,42,0.20)] lg:-mt-10"
            />
            <div>
              <p className="text-sm font-semibold tracking-wide text-emerald-700">Lead Developer / System Designer</p>
              <h2 className="mt-3 text-5xl font-bold tracking-tight text-slate-950">Track Me Safe</h2>
              <h3 className="mt-2 text-4xl font-bold tracking-tight text-emerald-600">GPS & Safety Monitoring System</h3>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-slate-600">
            Focused on system architecture, UI/UX design, and software implementation for a safety-focused GPS monitoring
            platform.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border border-emerald-100 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.09)]">
            <div className="grid min-h-[430px] items-center gap-8 bg-emerald-50/60 p-8 md:grid-cols-[0.85fr_1fr]">
              <PhonePreview />
              <div className="grid gap-4">
                {[
                  ["Live Tracking", "Active GPS route and responder status.", "text-emerald-700", "border-emerald-100"],
                  ["Safe Route", "Guided path away from danger zones.", "text-emerald-700", "border-emerald-100"],
                  ["Danger Zone", "Detected risk area and alert priority.", "text-red-600", "border-red-100"],
                  ["Responder ETA", "Nearest responder calculated by distance.", "text-emerald-700", "border-emerald-100"],
                ].map(([title, description, color, border]) => (
                  <div key={title} className={`border ${border} bg-white p-5 shadow-sm`}>
                    <p className={`font-semibold ${color}`}>{title}</p>
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-emerald-100 bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.09)]">
            <p className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold text-emerald-700">
              Running for Best in Capstone - TIP Manila & TIP QC
            </p>
            <h3 className="mt-5 text-4xl font-bold tracking-tight text-slate-950">
              Track Me Safe - GPS & Safety Monitoring System
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              Lead Developer / System Designer
              <br />
              Focused on system architecture, UI/UX design, and software implementation
            </p>

            <div className="mt-8 grid gap-5">
              {[
                ["Secure Authentication", "Firebase Phone Auth with SMS fallback verification for secure and reliable access."],
                ["Real-time Tracking", "Google Maps SDK, live GPS tracking, Safe Route guidance, and Danger Zone detection."],
                ["Smart Alerts", "Rule-based AI logic identifies the nearest responder and sends rapid FCM status updates."],
                ["Admin Dashboard", "SOS monitoring, user management, danger zone reviews, and incident logging."],
              ].map(([title, description]) => (
                <div key={title}>
                  <h4 className="font-semibold text-slate-950">{title}</h4>
                  <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border border-emerald-100 bg-emerald-50/70 p-4 sm:grid-cols-2">
              {["OTP Auth", "Real-time GPS", "FCM Alerts", "Firestore"].map((item) => (
                <div key={item} className="bg-white px-4 py-3 text-sm font-medium text-emerald-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[2rem] border border-emerald-100 bg-[linear-gradient(135deg,#ffffff,#f0fdf4)] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <button
            type="button"
            onClick={() => setIsStackOpen((value) => !value)}
            className="mx-auto flex items-center gap-3 rounded-full border border-emerald-200 bg-white px-6 py-3 text-sm font-semibold tracking-wide text-emerald-700 shadow-[0_14px_35px_rgba(16,185,129,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(16,185,129,0.24)]"
          >
            <span className="hidden h-px w-16 bg-emerald-200 sm:block lg:w-24" />
            <span>TECHNOLOGY STACK</span>
            <span className={`transition-transform duration-300 ${isStackOpen ? "rotate-45" : ""}`}>+</span>
            <span className="hidden h-px w-16 bg-emerald-200 sm:block lg:w-24" />
          </button>

          {isStackOpen && (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {stackItems.map(([title, items]) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-emerald-100 bg-[linear-gradient(135deg,#ffffff,#ecfdf5)] p-5 shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_20px_45px_rgba(16,185,129,0.16)]"
                >
                  <p className="font-semibold text-emerald-700 transition group-hover:text-emerald-600">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{items}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PhonePreview() {
  return (
    <div className="mx-auto w-56 bg-slate-950 p-3 shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
      <div className="min-h-[370px] border border-white/10 bg-slate-900 p-5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>9:41</span>
          <span>LTE</span>
        </div>
        <p className="mt-8 text-sm text-slate-300">Hello, User</p>
        <p className="mt-1 text-xs text-emerald-300">You are Protected</p>
        <div className="mx-auto mt-10 flex h-28 w-28 items-center justify-center rounded-full border-4 border-red-400 bg-red-500/25 shadow-[0_0_28px_rgba(239,68,68,0.28)]">
          <span className="text-3xl font-bold text-white">SOS</span>
        </div>
        <div className="mt-8 space-y-3">
          <div className="border border-emerald-400/20 bg-emerald-500/10 p-3">
            <p className="text-xs text-slate-400">Live Location</p>
            <p className="text-sm font-semibold text-white">Manila, Philippines</p>
          </div>
          <div className="border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-slate-400">Nearest Responder</p>
            <p className="text-sm font-semibold text-emerald-300">ETA: 3 mins</p>
          </div>
        </div>
      </div>
    </div>
  );
}
