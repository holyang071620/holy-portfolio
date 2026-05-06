"use client";

import { usePortfolioAssistant } from "@/components/PortfolioAssistant";

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Designs", "#designs"],
  ["Certificates", "#certifications"],
  ["Contact", "#contact"],
];

export default function Header() {
  const { openAssistant } = usePortfolioAssistant();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-2xl font-bold tracking-tight text-white">
          H<span className="text-indigo-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-indigo-400">
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={openAssistant}
          className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:scale-105"
        >
          Let&apos;s Connect
        </button>
      </nav>
    </header>
  );
}
