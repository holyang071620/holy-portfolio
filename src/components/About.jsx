"use client";

import { useState } from "react";
import { organizations } from "@/data/portfolio";

export default function About() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.25)] backdrop-blur-xl lg:p-10">
          <p className="text-sm font-medium text-indigo-400">About Me</p>
          <h2 className="mt-3 text-3xl font-bold text-white">Building systems with structure, clarity, and purpose.</h2>
          <p className="mt-5 leading-relaxed text-slate-300">
            I specialize in designing digital solutions that balance technical depth and user experience. My work sits at
            the intersection of software architecture, cloud systems, and interface design-creating secure, scalable, and
            intuitive systems built for real-world use.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.25)] backdrop-blur-xl lg:p-10">
          <div>
            <p className="text-sm font-medium text-indigo-400">Education</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-xl font-semibold text-white">Technological Institute of the Philippines</h3>
              <p className="mt-2 text-sm font-medium text-slate-300">BS Information Technology</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Focused on systems, design, and software architecture.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-8">
            <button
              type="button"
              onClick={() => setIsOpen((value) => !value)}
              className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left transition hover:border-indigo-400/50 hover:bg-white/[0.07]"
            >
              <span className="text-sm font-medium text-indigo-400">Organizations</span>
              <span className={`text-2xl leading-none text-indigo-300 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                +
              </span>
            </button>

            {isOpen && (
              <div className="mt-6 space-y-7">
                {organizations.map((organization, index) => (
                  <article key={organization.name} className={index < organizations.length - 1 ? "border-b border-white/10 pb-6" : ""}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-semibold text-white">{organization.name}</h3>
                      <p className="text-sm font-medium text-indigo-300">{organization.years}</p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-300">{organization.role}</p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-400">
                      {organization.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
