"use client";

import { usePortfolioAssistant } from "@/components/PortfolioAssistant";

export default function AssistantCta() {
  const { openAssistant } = usePortfolioAssistant();

  return (
    <section className="pt-24">
      <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-slate-950 px-8 py-14 text-white shadow-[0_20px_80px_rgba(15,23,42,0.12)] lg:flex-row lg:items-center lg:px-12">
        <div>
          <p className="font-medium text-indigo-400">AI Assistant</p>
          <h2 className="mt-3 text-4xl font-bold lg:text-5xl">Ask my AI assistant about my work.</h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-400">
            Explore my projects, design process, technical stack, and experience through a guided portfolio assistant.
          </p>
        </div>
        <button
          type="button"
          onClick={openAssistant}
          className="shrink-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-4 font-semibold text-white shadow-xl shadow-indigo-500/20 transition hover:scale-105"
        >
          Let&apos;s Chat
        </button>
      </div>
    </section>
  );
}
