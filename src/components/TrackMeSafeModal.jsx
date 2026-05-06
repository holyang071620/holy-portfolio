"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const technologies = [
  "Flutter (Dart)",
  "Material UI (Flutter widgets)",
  "Google Maps Platform",
  "google_maps_flutter",
  "Google Directions API",
  "Geolocator",
  "Firebase Authentication",
  "Phone OTP",
  "Firebase Firestore",
  "Firebase Cloud Messaging (FCM)",
  "speech_to_text",
  "flutter_tts",
  "Firebase Console",
  "Firebase JS SDK",
  "HTML",
  "JavaScript",
  "Visual Studio Code",
  "Android Studio",
  "GitHub",
  "Postman",
  "Figma",
];

const responsibilities = [
  "Led overall project planning and development",
  "Designed system architecture and application workflows",
  "Implemented core mobile application features using Android Studio",
  "Managed API, Firebase, and notification integrations",
  "Oversaw debugging, optimization, and team coordination",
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
        className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(124,58,237,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(124,58,237,0.34)]"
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
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-white/15 bg-slate-950/90 text-white shadow-[0_30px_120px_rgba(16,185,129,0.24)] ring-1 ring-emerald-400/20 animate-[assistant-in_180ms_ease-out]">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.20),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.18),_transparent_30%)]" />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-slate-200 transition hover:bg-white/15 hover:text-white"
              aria-label="Close Track Me Safe case study"
            >
              x
            </button>

            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Capstone Showcase</p>
                <h2 className="mt-3 text-4xl font-bold tracking-tight lg:text-5xl">Track Me Safe</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-300">
                  A GPS-based monitoring and safety system focused on tracking, security, and real-time monitoring workflows.
                </p>
                <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
                  <video className="aspect-video w-full object-cover" src="/media/track-me-safe-demo.mp4" controls preload="metadata" />
                </div>
              </div>

              <aside className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
                <Image
                  src="/images/trackmesafe-logo.svg"
                  alt="TrackMeSafe logo"
                  width={96}
                  height={96}
                  className="h-24 w-24 rounded-3xl border border-white/10 bg-slate-950 object-cover shadow-lg"
                />
                <h3 className="mt-6 text-2xl font-bold">Role & Responsibilities</h3>
                <p className="mt-2 text-sm font-semibold text-emerald-300">Team Leader / Lead Developer</p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  {responsibilities.map((item) => (
                    <li key={item} className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            <div className="grid gap-6 border-t border-white/10 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
              <div>
                <h3 className="text-2xl font-bold">Technologies Used</h3>
                <div className="mt-4 flex max-h-72 flex-wrap gap-3 overflow-y-auto pr-1">
                  {technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-violet-300/20 bg-white/8 px-4 py-2 text-sm font-medium text-violet-100 shadow-[0_10px_24px_rgba(79,70,229,0.12)]">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold">Project Screens</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {["SOS Monitoring", "Safe Route", "Responder ETA"].map((label) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/8 p-4">
                      <div className="h-28 rounded-xl bg-[linear-gradient(135deg,#052e2b,#064e3b)]" />
                      <p className="mt-3 text-sm font-semibold text-emerald-100">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
