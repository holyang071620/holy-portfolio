"use client";

import { useEffect, useMemo, useState } from "react";

const basePath = "/designs/cocogen/";

const websiteGroups = [
  {
    key: "public",
    title: "Public Website UI/UX",
    description: "Website revamp screens for homepage, product discovery, partner onboarding, navigation, footer, and support states.",
    cover: "viber_image_2026-07-02_01-47-17-275.png",
    shots: [
      ["viber_image_2026-07-02_01-47-17-275.png", "Homepage with assistant quote flow"],
      ["viber_image_2026-07-02_01-46-21-394.png", "Homepage assistant entry state"],
      ["viber_image_2026-07-02_00-57-34-821.png", "Partner landing hero"],
      ["viber_image_2026-07-02_00-59-31-568.png", "Partner overview page"],
      ["viber_image_2026-07-02_01-00-10-686.png", "Partner application form"],
      ["viber_image_2026-07-02_01-00-48-258.png", "Partner application step one"],
      ["viber_image_2026-07-02_01-01-28-508.png", "Resume upload step"],
      ["viber_image_2026-07-02_01-02-19-692.png", "Application submitted state"],
      ["viber_image_2026-07-02_01-02-40-263.png", "Email confirmation modal"],
      ["viber_image_2026-07-02_01-03-07-847.png", "Account activation page"],
      ["viber_image_2026-07-02_01-19-14-917.png", "Primary navigation proposal"],
      ["viber_image_2026-07-02_01-19-43-158.png", "Light navigation proposal"],
      ["viber_image_2026-07-02_01-20-01-890.png", "Compact navigation proposal"],
      ["viber_image_2026-07-02_01-20-17-360.png", "Dark navigation proposal"],
      ["viber_image_2026-07-02_01-20-34-728.png", "Navigation proposal with quote actions"],
      ["viber_image_2026-07-02_01-20-51-032.png", "Footer direction"],
      ["viber_image_2026-07-02_01-21-05-713.png", "Light footer direction"],
      ["viber_image_2026-07-02_01-21-26-557.png", "Blue footer direction"],
      ["viber_image_2026-07-02_01-21-43-320.png", "Footer proposal with CTA"],
      ["viber_image_2026-07-02_01-22-02-223.png", "About dropdown proposal"],
      ["viber_image_2026-07-02_01-22-41-166.png", "Product category tablet view"],
      ["viber_image_2026-07-02_01-23-47-662.png", "Mobile product menu states"],
      ["viber_image_2026-07-02_01-24-09-546.png", "Tablet product category"],
      ["viber_image_2026-07-02_01-24-34-213.png", "Mobile footer"],
      ["viber_image_2026-07-02_01-25-08-169.png", "Product lines page"],
      ["viber_image_2026-07-02_01-25-29-840.png", "Auto Excel Plus page"],
      ["viber_image_2026-07-02_01-33-34-564.png", "Account created toast"],
      ["viber_image_2026-07-02_01-39-00-469.png", "Maintenance desktop state"],
      ["viber_image_2026-07-02_01-39-21-539.png", "Maintenance mobile state"],
      ["viber_image_2026-07-02_01-39-45-786.png", "404 desktop state"],
      ["viber_image_2026-07-02_01-40-15-633.png", "404 mobile state"],
      ["viber_image_2026-07-02_01-42-23-537.png", "Car information help modal"],
      ["viber_image_2026-07-02_01-42-51-950.png", "Premium review page"],
    ],
  },
  {
    key: "portal",
    title: "Portal & Dashboard",
    description: "Operational dashboard, loyalty, policyholder, quotation, and partner portal screens for repeat workflows.",
    cover: "viber_image_2026-07-02_01-04-09-420.png",
    shots: [
      ["viber_image_2026-07-02_01-04-09-420.png", "Partner dashboard"],
      ["viber_image_2026-07-02_01-04-44-813.png", "Quotation table"],
      ["viber_image_2026-07-02_01-05-00-986.png", "Select quotation modal"],
      ["viber_image_2026-07-02_01-05-30-538.png", "Domestic travel quote form"],
      ["viber_image_2026-07-02_01-07-23-306.png", "Travel plans comparison"],
      ["viber_image_2026-07-02_01-08-03-885.png", "Quote review details"],
      ["viber_image_2026-07-02_01-10-58-136.png", "Download quotation dialog"],
      ["viber_image_2026-07-02_01-11-22-978.png", "Cancel quotation dialog"],
      ["viber_image_2026-07-02_01-11-52-548.png", "Multi-destination quote form"],
      ["viber_image_2026-07-02_01-12-20-604.png", "COVID coverage comparison"],
      ["viber_image_2026-07-02_01-32-27-693.png", "Policyholder dashboard"],
      ["viber_image_2026-07-02_01-33-02-435.png", "Partner hub dashboard"],
      ["viber_image_2026-07-02_01-36-05-673.png", "Policy hub dashboard"],
      ["viber_image_2026-07-02_01-36-38-412.png", "Voucher detail"],
      ["viber_image_2026-07-02_01-36-57-548.png", "Redeem points state"],
      ["viber_image_2026-07-02_01-37-27-862.png", "Redeemed points state"],
    ],
  },
  {
    key: "claims",
    title: "Claims & Assistance",
    description: "Motor claims, partner shop discovery, Trip Sagip assistance, contact directories, and recovery requirements.",
    cover: "viber_image_2026-07-02_01-28-09-233.png",
    shots: [
      ["viber_image_2026-07-02_01-28-09-233.png", "Gawa Agad claims process"],
      ["viber_image_2026-07-02_01-27-49-197.png", "Claims process details"],
      ["viber_image_2026-07-02_01-28-24-049.png", "Contact directory"],
      ["viber_image_2026-07-02_01-28-50-174.png", "Claim recovery requirements"],
      ["viber_image_2026-07-02_01-29-16-889.png", "Emergency contact information"],
      ["viber_image_2026-07-02_01-29-34-742.png", "Need more help section"],
      ["viber_image_2026-07-02_01-29-57-349.png", "Partner shops modal"],
      ["viber_image_2026-07-02_01-30-22-046.png", "Mobile claims flow"],
      ["viber_image_2026-07-02_01-30-33-983.png", "Partner shops mobile comparison"],
      ["viber_image_2026-07-02_01-26-12-911.png", "Trip Sagip long page"],
      ["viber_image_2026-07-02_01-26-30-021.png", "Trip Sagip service tabs"],
      ["viber_image_2026-07-02_01-26-43-332.png", "Motor claim CTA component"],
      ["viber_image_2026-07-02_01-27-20-695.png", "Trip Sagip mobile states"],
    ],
  },
];

const mobileGroup = {
  key: "mobile",
  title: "Mobile UI/UX",
  description: "Small-screen quote creation, insurance support, menus, forms, payment prompts, and chatbot assistance.",
  cover: "viber_image_2026-07-02_01-48-04-826.png",
  shots: [
    ["viber_image_2026-07-02_01-48-04-826.png", "Cocogen assistant mobile flow"],
    ["viber_image_2026-07-02_01-12-51-635.png", "Mobile package bottom sheet"],
    ["viber_image_2026-07-02_01-13-17-005.png", "Mobile reminders modal"],
    ["viber_image_2026-07-02_01-13-39-820.png", "Mobile quotation selector"],
    ["viber_image_2026-07-02_01-14-12-516.png", "Mobile quote form"],
    ["viber_image_2026-07-02_01-14-57-041.png", "Mobile plan comparison"],
    ["viber_image_2026-07-02_01-15-21-291.png", "Mobile coverage details"],
    ["viber_image_2026-07-02_01-15-39-054.png", "Mobile review actions"],
    ["viber_image_2026-07-02_01-16-11-885.png", "Mobile price breakdown"],
    ["viber_image_2026-07-02_01-16-29-296.png", "Mobile quote save actions"],
    ["viber_image_2026-07-02_01-16-55-254.png", "Mobile quotation toast"],
    ["viber_image_2026-07-02_01-17-10-266.png", "Mobile reminder modal"],
    ["viber_image_2026-07-02_01-17-44-847.png", "Mobile quotation list"],
    ["viber_image_2026-07-02_01-17-59-903.png", "Mobile few reminders"],
    ["viber_image_2026-07-02_01-18-48-580.png", "Mobile package selection"],
    ["viber_image_2026-07-02_01-23-18-324.png", "Mobile navigation flow"],
    ["viber_image_2026-07-02_01-31-36-297.png", "Policyholder onboarding mobile"],
    ["viber_image_2026-07-02_01-31-50-016.png", "Branch hours modal"],
    ["viber_image_2026-07-02_01-35-13-541.png", "Mobile upload and payment method"],
    ["viber_image_2026-07-02_01-40-45-912.png", "Mobile quotation cards"],
    ["viber_image_2026-07-02_01-41-14-637.png", "Plan comparison table"],
    ["viber_image_2026-07-02_01-42-02-531.png", "Premium summary"],
  ],
};

const modalData = {
  website: {
    eyebrow: "Website UI/UX Design",
    title: "Cocogen Insurance Inc. Website Revamp",
    description:
      "Figma-led website design work organized into public website screens, portal and dashboard flows, and service assistance experiences.",
    groups: websiteGroups,
  },
  mobile: {
    eyebrow: "Mobile UI/UX Design",
    title: "Cocogen Mobile Experience Screens",
    description:
      "Mobile-first Figma screens focused on short tasks, clear choices, large tap targets, bottom sheets, and direct support flows.",
    groups: [mobileGroup],
  },
};

export default function DesignShowcase() {
  const [activeModalKey, setActiveModalKey] = useState(null);
  const [activeGroupKey, setActiveGroupKey] = useState(null);
  const [activeImage, setActiveImage] = useState(null);

  const activeModal = activeModalKey ? modalData[activeModalKey] : null;

  useEffect(() => {
    if (activeModal && !activeGroupKey) {
      setActiveGroupKey(activeModal.groups[0].key);
    }
  }, [activeGroupKey, activeModal]);

  const activeGroup = useMemo(() => {
    if (!activeModal) return null;
    return activeModal.groups.find((group) => group.key === activeGroupKey) || activeModal.groups[0];
  }, [activeGroupKey, activeModal]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key !== "Escape") return;
      if (activeImage) {
        setActiveImage(null);
        return;
      }
      setActiveModalKey(null);
    }

    const hasOpenOverlay = Boolean(activeModal || activeImage);
    document.addEventListener("keydown", handleEscape);
    document.body.classList.toggle("overflow-hidden", hasOpenOverlay);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("overflow-hidden");
    };
  }, [activeImage, activeModal]);

  function openModal(key) {
    setActiveImage(null);
    setActiveModalKey(key);
    setActiveGroupKey(modalData[key].groups[0].key);
  }

  return (
    <section
      id="designs"
      className="relative rounded-[1.75rem] border border-sky-100 bg-[linear-gradient(135deg,#eef7ff_0%,#f7fbff_46%,#eef2ff_100%)] p-6 shadow-[0_28px_90px_rgba(14,116,144,0.10)] sm:p-8 lg:p-10"
    >
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Design Showcase</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Cocogen Insurance Inc. website design work.</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Contributed to website design initiatives under the Innovation Team by creating modern UI/UX concepts, responsive layouts, interactive Figma prototypes, and user-centered interface improvements aligned with Cocogen brand guidelines.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
        <div className="grid lg:grid-cols-[1fr_1fr]">
          <button
            type="button"
            onClick={() => openModal("website")}
            className="group relative min-h-[460px] overflow-hidden bg-slate-950 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <img
              src={`${basePath}viber_image_2026-07-02_01-47-17-275.png`}
              alt="Cocogen website revamp preview"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-75 transition duration-500 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.88),rgba(15,23,42,0.48),rgba(15,23,42,0.10))]" />
            <div className="relative flex min-h-[460px] flex-col justify-end p-6 text-white sm:p-8">
              <p className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-md">
                Figma Design Work
              </p>
              <h3 className="mt-5 max-w-xl text-4xl font-bold tracking-tight">Website UI/UX Design</h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200">
                Website revamp concepts with internal divisions for public pages, portal and dashboard screens, and claims assistance flows.
              </p>
              <span className="mt-6 inline-flex w-fit items-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition group-hover:bg-sky-50">
                Open website gallery
              </span>
            </div>
          </button>

          <div className="grid gap-0 border-t border-slate-200 lg:border-l lg:border-t-0">
            <button
              type="button"
              onClick={() => openModal("mobile")}
              className="group grid min-h-[290px] gap-6 border-b border-slate-200 p-6 text-left transition hover:bg-sky-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 sm:grid-cols-[1fr_1fr] sm:p-8"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <img
                  src={`${basePath}${mobileGroup.cover}`}
                  alt="Cocogen mobile UI preview"
                  className="h-full min-h-[230px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">Mobile UI/UX</p>
                <h3 className="mt-3 text-2xl font-bold text-slate-950">Small-screen flows</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Mobile quote creation, insurance support, menus, forms, payment prompts, and chatbot assistance.
                </p>
                <span className="mt-5 w-fit rounded-2xl border border-sky-200 bg-white px-4 py-2 text-sm font-bold text-sky-800 transition group-hover:border-sky-300">
                  Open mobile gallery
                </span>
              </div>
            </button>

            <div className="grid gap-4 bg-slate-50 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Future design space</p>
              <h3 className="text-2xl font-bold text-slate-950">Ready for more website projects.</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Cocogen is the current featured project. This area can later hold additional website or product design work without changing the section structure.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {websiteGroups.map((group) => (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => {
                      openModal("website");
                      setActiveGroupKey(group.key);
                    }}
                    className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-sky-300 hover:bg-sky-50"
                  >
                    <p className="text-sm font-bold leading-tight text-slate-950">{group.title}</p>
                    <p className="mt-2 text-xs font-semibold text-sky-700">Open division</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {activeModal && activeGroup && (
        <GalleryModal
          modal={activeModal}
          activeGroup={activeGroup}
          activeGroupKey={activeGroup.key}
          onGroupChange={setActiveGroupKey}
          onClose={() => setActiveModalKey(null)}
          onImageOpen={(index) => setActiveImage({ shots: activeGroup.shots, index })}
        />
      )}

      {activeImage && (
        <ImageModal
          image={activeImage}
          onClose={() => setActiveImage(null)}
          onNavigate={(index) => setActiveImage((current) => ({ ...current, index }))}
        />
      )}
    </section>
  );
}

function GalleryModal({ modal, activeGroup, activeGroupKey, onGroupChange, onClose, onImageOpen }) {
  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/75 px-4 py-6 backdrop-blur-xl sm:px-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[calc(100vh-3rem)] w-full max-w-7xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_120px_rgba(0,0,0,0.34)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-xl font-semibold text-slate-500 shadow-sm transition hover:text-slate-950"
          aria-label="Close design gallery"
        >
          x
        </button>

        <div className="grid min-h-0 w-full lg:grid-cols-[0.34fr_0.66fr]">
          <aside className="max-h-[calc(100vh-3rem)] overflow-y-auto bg-slate-950 p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">{modal.eyebrow}</p>
            <h3 className="mt-4 text-4xl font-bold tracking-tight">{modal.title}</h3>
            <p className="mt-5 text-sm leading-relaxed text-slate-300">{modal.description}</p>

            <div className="mt-8 grid gap-3">
              {modal.groups.map((group) => (
                <button
                  key={group.key}
                  type="button"
                  onClick={() => onGroupChange(group.key)}
                  className={`rounded-2xl border px-4 py-3 text-left transition ${
                    activeGroupKey === group.key
                      ? "border-sky-300 bg-sky-400/20 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <p className="text-sm font-bold">{group.title}</p>
                  <p className="mt-1 text-xs leading-relaxed opacity-80">{group.description}</p>
                </button>
              ))}
            </div>
          </aside>

          <div className="max-h-[calc(100vh-3rem)] overflow-y-auto p-5 sm:p-7">
            <div className="mb-5 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <img src={`${basePath}${activeGroup.cover}`} alt={`${activeGroup.title} cover`} className="h-56 w-full object-cover object-top sm:h-64" />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Current division</p>
                <h4 className="mt-2 text-2xl font-bold text-slate-950">{activeGroup.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeGroup.description}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {activeGroup.shots.map(([file, title], index) => (
                <button
                  key={`${file}-${index}`}
                  type="button"
                  onClick={() => onImageOpen(index)}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={`${basePath}${file}`}
                      alt={title}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold leading-tight text-slate-950">{title}</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">Open preview</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageModal({ image, onClose, onNavigate }) {
  const [file, title] = image.shots[image.index];
  const total = image.shots.length;
  const previousIndex = (image.index - 1 + total) % total;
  const nextIndex = (image.index + 1) % total;

  function updateIndex(index) {
    onNavigate(index);
  }

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950/90 px-4 py-6 backdrop-blur-xl"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-full w-full max-w-6xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl font-semibold text-slate-600 shadow-lg transition hover:text-slate-950"
          aria-label="Close enlarged design preview"
        >
          x
        </button>
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
          <div className="border-b border-slate-200 px-5 py-4">
            <p className="pr-12 text-sm font-semibold text-slate-950">{title}</p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {image.index + 1} of {total}
            </p>
          </div>
          <div className="relative max-h-[82vh] overflow-auto bg-slate-100 p-3">
            <img src={`${basePath}${file}`} alt={title} className="mx-auto h-auto max-w-full rounded-lg bg-white" />
            {total > 1 && (
              <div className="sticky bottom-4 mx-auto mt-3 flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => updateIndex(previousIndex)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => updateIndex(nextIndex)}
                  className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-800"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
