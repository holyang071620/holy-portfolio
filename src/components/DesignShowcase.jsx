"use client";

import { useEffect, useState } from "react";
import { designCards } from "@/data/portfolio";

export default function DesignShowcase() {
  const [activePanel, setActivePanel] = useState(null);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setActivePanel(null);
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.body.classList.toggle("overflow-hidden", Boolean(activePanel));

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("overflow-hidden");
    };
  }, [activePanel]);

  return (
    <section id="designs">
      <h2 className="text-4xl font-bold tracking-tight text-slate-900">Design Showcase</h2>
      <p className="mt-2 text-xl text-slate-500">Selected UI/UX explorations and interface concepts.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {designCards.map((design) => (
          <button
            key={design.key}
            type="button"
            onClick={() => setActivePanel(design.key)}
            className="group flex h-72 flex-col justify-end rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-2 hover:border-indigo-200"
          >
            <p className="text-sm font-medium text-indigo-500 opacity-0 transition group-hover:opacity-100">View details</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">{design.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{design.description}</p>
          </button>
        ))}
      </div>

      {activePanel && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-6 py-10 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActivePanel(null);
          }}
        >
          <div className="relative max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white shadow-[0_24px_90px_rgba(15,23,42,0.35)]">
            <button
              type="button"
              onClick={() => setActivePanel(null)}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:text-slate-900"
              aria-label="Close modal"
            >
              x
            </button>
            {activePanel === "website" && <WebsitePanel />}
            {activePanel === "mobile" && <MobilePanel />}
            {activePanel === "components" && <ComponentsPanel />}
          </div>
        </div>
      )}
    </section>
  );
}

function WebsitePanel() {
  return (
    <div className="grid gap-8 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
      <div>
        <p className="text-sm font-semibold text-indigo-500">Website UI/UX Designs</p>
        <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Cocogen Web Experiences</h3>
        <p className="mt-4 leading-relaxed text-slate-600">
          Website layouts created for clearer partner onboarding, insurance service discovery, and claim-related guidance.
        </p>
        <div className="mt-8 grid gap-4">
          {["Partnership Page", "Trip Sagip Page", "Gawa Agad Page"].map((title) => (
            <div key={title} className="rounded-2xl border border-slate-200 p-5">
              <h4 className="font-semibold text-slate-950">{title}</h4>
              <p className="mt-2 text-sm text-slate-600">Structured content blocks, clear hierarchy, and practical user flows.</p>
            </div>
          ))}
        </div>
      </div>
      <PreviewSurface title="Cocogen Website" heading="Insurance service pages" />
    </div>
  );
}

function MobilePanel() {
  return (
    <div className="grid gap-8 p-8 lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
      <div>
        <p className="text-sm font-semibold text-indigo-500">Mobile UI/UX Designs</p>
        <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Mobile-first Assistance Flows</h3>
        <p className="mt-4 leading-relaxed text-slate-600">
          Mobile concepts designed around fast decisions, accessible navigation, and clear emergency task flows.
        </p>
        <div className="mt-8 space-y-4 text-slate-600">
          <p><span className="font-semibold text-slate-950">Navigation:</span> simplified service categories and quick-action controls.</p>
          <p><span className="font-semibold text-slate-950">Forms:</span> reduced friction for claims, assistance requests, and user details.</p>
          <p><span className="font-semibold text-slate-950">Feedback:</span> clear status states for submission, review, and support updates.</p>
        </div>
      </div>
      <div className="flex justify-center gap-5 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
        {[0, 1].map((item) => (
          <div key={item} className={`h-[520px] w-56 rounded-[2rem] bg-slate-950 p-4 shadow-xl ${item === 1 ? "hidden sm:block" : ""}`}>
            <div className="h-full rounded-[1.5rem] bg-white p-4">
              <div className={`${item === 0 ? "h-32 bg-indigo-100" : "h-20 bg-emerald-100"} rounded-2xl`} />
              <div className="mt-5 space-y-3">
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComponentsPanel() {
  return (
    <div className="p-8 lg:p-10">
      <p className="text-sm font-semibold text-indigo-500">UI Components Designed at Cocogen</p>
      <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Reusable Interface Components</h3>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Component patterns designed for Cocogen pages, keeping content structured, scannable, and consistent across service experiences.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {["Hero sections", "Service tabs", "Accordion panels", "Process timelines", "Coverage summaries", "Contact cards"].map((component) => (
          <div key={component} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="h-28 rounded-xl border border-slate-100 bg-slate-50" />
            <h4 className="mt-4 font-semibold text-slate-950">{component}</h4>
            <p className="mt-2 text-sm text-slate-600">Designed for clear hierarchy, reusable structure, and responsive behavior.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewSurface({ title, heading }) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="h-36 bg-[linear-gradient(120deg,#0f3554,#0ea5e9)] p-6 text-white">
          <p className="text-sm opacity-80">{title}</p>
          <h4 className="mt-3 text-3xl font-bold">{heading}</h4>
        </div>
        <div className="space-y-4 p-6">
          <div className="h-20 rounded-2xl border border-slate-200 bg-slate-50" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-24 rounded-2xl border border-slate-200 bg-white" />
            <div className="h-24 rounded-2xl border border-slate-200 bg-white" />
            <div className="h-24 rounded-2xl border border-slate-200 bg-white" />
          </div>
          <div className="h-32 rounded-2xl border border-slate-200 bg-slate-50" />
        </div>
      </div>
    </div>
  );
}
