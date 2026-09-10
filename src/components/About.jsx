"use client";

import Image from "next/image";
import { useState } from "react";
import { organizations } from "@/data/portfolio";

const aboutStats = [
  ["User-Centered", "Empathy-led design", "Interfaces shaped around real people and clear workflows."],
  ["Purposeful", "Meaningful systems", "Building tools that support decisions, safety, and community impact."],
  ["Clear Thinking", "Structured execution", "Turning complex ideas into organized, usable digital experiences."],
];

export default function About() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-950 shadow-[0_28px_90px_rgba(15,23,42,0.12)] sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center">
          <div>
            <p className="w-fit rounded-full border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-500">
              About me
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-slate-950 lg:text-5xl">
              I build digital solutions that are intuitive, scalable, and built for real world impact.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              I believe great technology begins with understanding both <strong className="font-semibold text-slate-900">people and problems</strong>. I combine{" "}
              <strong className="font-semibold text-slate-900">full stack development, UI/UX design, cloud technologies, and systems thinking</strong>{" "}
              to turn ideas into secure, scalable, and user centered digital solutions.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              As I continue exploring <strong className="font-semibold text-slate-900">AI and machine learning</strong>, I&apos;m expanding how I approach
              problem solving from designing intuitive interfaces and building applications to training models and thinking
              about how different technologies work together as complete systems.
            </p>
            <div className="mt-8 h-px w-16 bg-slate-950" />
            <p className="mt-5 font-serif text-3xl italic text-slate-700">Holy Obina</p>
          </div>

          <div className="lg:justify-self-end">
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 shadow-[0_22px_60px_rgba(15,23,42,0.14)]">
              <Image
                src="/media/holy-profile-new.jpg"
                alt="Holy Obina"
                width={560}
                height={560}
                className="aspect-[4/3] w-full object-cover object-[center_18%]"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {aboutStats.map(([label, title, description]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-950">{label}</p>
              <p className="mt-2 text-lg font-bold text-slate-950">{title}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-200 pt-8">
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left transition hover:border-indigo-200 hover:bg-white"
          >
            <span className="text-sm font-semibold text-indigo-600">Organizations</span>
            <span className={`text-2xl leading-none text-indigo-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
              +
            </span>
          </button>

          {isOpen && (
            <div className="mt-6 space-y-5">
              {organizations.map((organization, index) => (
                <article key={organization.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-950">{organization.name}</h3>
                    </div>
                    <p className="text-sm font-semibold text-indigo-500">{organization.years}</p>
                  </div>
                  <div className="mt-4 space-y-6">
                    {organization.roles.map((entry) => (
                      <div key={`${organization.name}-${entry.role}`}>
                        <p className="text-sm font-semibold text-slate-600">{entry.role}</p>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-500">
                          {entry.details.map((detail) => (
                            <li key={`${index}-${entry.role}-${detail}`}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
