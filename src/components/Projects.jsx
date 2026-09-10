"use client";

import Image from "next/image";
import TrackMeSafeModal from "@/components/TrackMeSafeModal";

const keyFeatures = [
  "AI-powered emergency contact prioritization",
  "Real-time danger zone detection",
  "Live location tracking",
  "Emergency alert system",
  "Admin dashboard",
  "Incident monitoring",
  "Firebase authentication",
  "Responsive web interface",
];

const techStack = [
  "Flutter (Dart)",
  "Material UI",
  "Google Maps Platform",
  "google_maps_flutter",
  "Google Directions API",
  "Geolocator",
  "Firebase Authentication",
  "Phone OTP",
  "Firebase Firestore",
  "Firebase Cloud Messaging",
  "speech_to_text",
  "flutter_tts",
  "Firebase Console",
  "Firebase JS SDK",
  "HTML",
  "JavaScript",
  "Android Studio",
  "VS Code",
  "GitHub",
  "Postman",
  "Figma",
];

const heroFeatures = [
  ["Real-time Alerts", "bell"],
  ["AI Contact Priority", "spark"],
  ["Safe Route Guidance", "shield"],
  ["Admin Monitoring", "monitor"],
];

const overviewCards = [
  ["AI-Powered Contact Prioritization", "spark"],
  ["Live Location Tracking", "pin"],
  ["Instant SOS Alerts", "bolt"],
  ["Admin Monitoring", "monitor"],
];

const eggVisionStack = [
  "Python",
  "TensorFlow",
  "Keras",
  "MobileNetV2",
  "Computer Vision",
  "Machine Learning",
  "Transfer Learning",
  "Google Colab",
];

const eggVisionHighlights = [
  "AI/ML Model Training",
  "Image Classification",
  "Transfer Learning",
];

export default function Projects() {
  return (
    <section id="projects" className="w-full border-y border-slate-900 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl border border-lime-300/10 bg-[#030b12] shadow-[0_28px_120px_rgba(0,0,0,0.34)]">
          <div className="relative grid gap-10 overflow-hidden bg-[radial-gradient(circle_at_78%_28%,rgba(217,244,60,0.22),transparent_34%),radial-gradient(circle_at_62%_52%,rgba(34,197,94,0.22),transparent_30%),linear-gradient(135deg,#020617_0%,#061411_58%,#123414_100%)] px-6 py-10 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-12 lg:py-14">
            <div className="capstone-orbit" />
            <span className="capstone-dot left-[61%] top-[25%]" />
            <span className="capstone-dot left-[83%] top-[67%]" />
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3">
                <p className="w-fit rounded-full border border-lime-300/25 bg-lime-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime-200">
                  Capstone Project
                </p>
                <p className="w-fit rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                  Project Lead
                </p>
              </div>
              <h2 className="mt-4 text-5xl font-bold tracking-tight">TrackMeSafe</h2>
              <h3 className="mt-2 text-4xl font-bold tracking-tight text-lime-300">Emergency Alert System</h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
                A real-time emergency alert and safety platform that helps users send SOS alerts, share live location,
                receive safe-route guidance, and coordinate faster emergency response.
              </p>
              <div className="mt-8">
                <TrackMeSafeModal />
              </div>
              <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {heroFeatures.map(([item, icon]) => (
                  <div key={item} className="text-center">
                    <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-lime-300/30 bg-lime-300/10 text-lime-200 shadow-[0_0_28px_rgba(217,244,60,0.20)]">
                      <FeatureIcon name={icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-2 text-xs font-medium leading-tight text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[390px]">
              <div className="capstone-phone-left absolute left-[16%] top-4 rotate-[-7deg]">
                <PhoneFrame>
                  <MockContactScreen hero />
                </PhoneFrame>
              </div>
              <div className="capstone-phone-right absolute right-[13%] top-12 rotate-[8deg]">
                <PhoneFrame>
                  <SafeRoutePreview />
                </PhoneFrame>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-6 -mt-9 grid gap-4 rounded-2xl border border-white/10 bg-white/8 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:mx-10 sm:grid-cols-3 lg:mx-12">
            <AwardItem title="Best Capstone Project" detail="BSIT TIP Manila" />
            <AwardItem title="2nd Place Overall" detail="TIP Capstone 2026" />
            <AwardItem title="Recognized for Impact" detail="Innovation, functionality, and real-time safety response." />
          </div>

          <div className="px-6 pb-10 pt-10 sm:px-10 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">Project Overview</p>
                <h3 className="mt-3 text-4xl font-bold tracking-tight text-white">
                  Built to Protect. <span className="text-lime-300">Designed to Respond.</span>
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  TrackMeSafe is an integrated safety platform that empowers individuals to act quickly during emergencies
                  and helps responders monitor, prioritize, and respond efficiently.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  It combines AI-assisted contact prioritization, real-time tracking, safe-route guidance, and admin tools
                  so the right people can receive the right alert at the right time.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {overviewCards.map(([item, icon]) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-lime-300/15 text-lime-200">
                        <FeatureIcon name={icon} className="h-5 w-5" />
                      </span>
                      <p className="mt-3 text-xs font-medium leading-tight text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-l border-white/10 pl-0 lg:pl-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">Key Features</p>
                <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {keyFeatures.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-lime-300/25 bg-lime-300/10 text-lime-200">
                        <FeatureIcon name="check" className="h-4 w-4" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">Tech Stack</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {techStack.map((item) => (
                  <div key={item} className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-200 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">Project Screens</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <ScreenCard title="AI-assisted Contact Selection" description="Smart prioritization of trusted and nearby contacts." tone="red">
                  <MockContactScreen />
                </ScreenCard>
                <ScreenCard title="Safe Route Guidance" description="AI-recommended safer route with map confirmation.">
                  <SafeRoutePreview compact />
                </ScreenCard>
                <ScreenCard title="Admin Dashboard" description="Monitor incidents, users, and response activities.">
                  <MockAdminScreen />
                </ScreenCard>
                <ScreenCard title="Capstone Overview" description="System modules and core functionality.">
                  <MockOverviewScreen />
                </ScreenCard>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-center shadow-[0_14px_40px_rgba(0,0,0,0.18)]">
              <p className="text-sm font-medium leading-relaxed text-slate-300">
                TrackMeSafe demonstrates how technology, AI, and real-time data can work together to make communities
                safer and emergency response faster.
              </p>
            </div>
          </div>
        </div>

        <div className="relative isolate mt-10 py-12">
          <div className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[#fff9e8]" />
        <article className="relative overflow-hidden rounded-3xl border border-amber-200 bg-[#fffdf8] text-slate-900 shadow-[0_24px_80px_rgba(120,53,15,0.12)]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300" />
          <div className="relative grid lg:grid-cols-[1.04fr_0.96fr]">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
              <div className="flex flex-wrap items-center gap-3">
                <p className="w-fit rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
                  Computer Vision Project
                </p>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Machine Learning</span>
              </div>

              <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">EggVision <span className="text-orange-600">AI</span></h2>
              <p className="mt-2 text-lg font-semibold text-slate-700">Egg Condition Classification</p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                A computer vision project where I trained and evaluated a machine learning model to classify egg images
                based on their condition. Using transfer learning with MobileNetV2, I built the image-classification
                pipeline in Python with TensorFlow/Keras and Google Colab—from dataset preparation and image preprocessing
                to model training, validation, and prediction.
              </p>

              <div className="mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">Key Highlights</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {eggVisionHighlights.map((item) => (
                    <span key={item} className="rounded-full border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-amber-200 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Tech Stack</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {eggVisionStack.map((item) => (
                    <span key={item} className="text-xs font-semibold text-slate-600">{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative min-h-[420px] border-t border-amber-200 bg-[#fff7e6] p-5 sm:p-7 lg:min-h-full lg:border-l lg:border-t-0">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-amber-200 bg-slate-950 shadow-[0_18px_45px_rgba(120,53,15,0.18)]">
                <Image
                  src="/images/eggvision-detection.jpg"
                  alt="EggVision AI classifying a normal egg through a live camera preview"
                  fill
                  sizes="(min-width: 1024px) 43vw, 100vw"
                  className="object-cover object-[center_60%] transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-5 pb-5 pt-12">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Model Output</p>
                      <p className="mt-1 text-sm font-medium text-white">Real-time condition prediction</p>
                    </div>
                    <span className="rounded-full border border-amber-300/40 bg-amber-300/15 px-3 py-1.5 text-xs font-semibold text-amber-100">Live inference</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
        </div>
      </div>
    </section>
  );
}

function AwardItem({ title, detail }) {
  return (
    <div className="flex items-center gap-4 sm:border-r sm:border-white/10 sm:last:border-r-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime-300/15 text-lime-200">
        <FeatureIcon name={title.includes("2nd") ? "medal" : title.includes("Impact") ? "star" : "trophy"} className="h-5 w-5" />
      </span>
      <div>
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">{detail}</p>
      </div>
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="rounded-[2.15rem] border border-white/10 bg-[#050816] p-2 shadow-[0_26px_70px_rgba(0,0,0,0.35)] ring-4 ring-[#070b1d]">
      {children}
    </div>
  );
}

function ScreenCard({ title, description, children, tone = "emerald" }) {
  const titleColor = tone === "red" ? "text-red-600" : "text-emerald-700";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 shadow-[0_14px_35px_rgba(0,0,0,0.20)]">
      <div className="flex min-h-[240px] items-center justify-center rounded-xl bg-slate-950 p-3">
        {children}
      </div>
      <p className={`mt-3 text-sm font-semibold ${titleColor}`}>{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-300">{description}</p>
    </div>
  );
}

function SafeRoutePreview({ compact = false }) {
  return (
    <div className={`mx-auto w-full ${compact ? "max-w-[132px]" : "max-w-[150px]"} rounded-[1.65rem] bg-slate-950 p-1.5 shadow-[0_18px_45px_rgba(15,23,42,0.22)]`}>
      <Image
        src="/images/trackmesafe-safe-route.png"
        alt="TrackMeSafe safe route confirmation screen"
        width={201}
        height={410}
        className="aspect-[9/19] w-full rounded-[1.3rem] object-cover"
      />
    </div>
  );
}

function MockContactScreen({ hero = false }) {
  return (
    <div className={`w-full ${hero ? "max-w-[152px]" : "max-w-[132px]"} aspect-[9/19] overflow-hidden rounded-[1.55rem] bg-[#111318] p-3 text-white shadow-lg`}>
      <div className="rounded-lg bg-red-500 p-2 text-[8px] font-semibold leading-tight">Choose recipients for your emergency alert</div>
      <p className="mt-3 text-[9px] font-semibold text-amber-300">Top 3 Trusted Contacts</p>
      {["Erry", "User", "sampl"].map((name) => (
        <div key={name} className="mt-1.5 flex items-center justify-between rounded-lg bg-white/5 p-1.5">
          <div>
            <p className="text-[9px] font-semibold">{name}</p>
            <p className="text-[7px] text-slate-400">09********</p>
          </div>
          <span className="h-2.5 w-2.5 rounded-full border border-slate-500" />
        </div>
      ))}
      <p className="mt-2.5 text-[9px] font-semibold text-emerald-400">Top 5 AI Nearby Contacts</p>
      <div className="mt-1.5 rounded-lg bg-emerald-500/10 p-1.5 text-[8px] text-emerald-100">Holy Obina - 1m</div>
      <div className="mt-2.5 rounded-lg bg-red-500 p-1.5 text-center text-[9px] font-semibold">Send SOS</div>
    </div>
  );
}

function MockAdminScreen() {
  return (
    <div className="w-full max-w-[132px] rounded-[1.25rem] bg-[#101820] p-3 text-white shadow-lg">
      <div className="rounded-lg bg-sky-500 p-2 text-center text-[10px] font-semibold">Admin Dashboard</div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {["SOS", "Users", "Zones", "Logs"].map((item) => (
          <div key={item} className="rounded-lg bg-white/8 p-2 text-center">
            <p className="text-sm font-bold text-emerald-300">{item === "SOS" ? "12" : item === "Users" ? "84" : item === "Zones" ? "9" : "31"}</p>
            <p className="text-[8px] text-slate-400">{item}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-lg bg-red-500/15 p-2 text-[9px] text-red-100">Active SOS Alert</div>
        <div className="rounded-lg bg-emerald-500/15 p-2 text-[9px] text-emerald-100">Responder assigned</div>
        <div className="rounded-lg bg-white/8 p-2 text-[9px] text-slate-300">Incident report logged</div>
      </div>
    </div>
  );
}

function FeatureIcon({ name, className = "h-5 w-5" }) {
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
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
      </>
    ),
    shield: <path d="M12 3l7 3v5c0 4.6-2.9 8.8-7 10-4.1-1.2-7-5.4-7-10V6l7-3z" />,
    monitor: (
      <>
        <rect x="4" y="5" width="16" height="11" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 16v5" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s6-5.1 6-11a6 6 0 0 0-12 0c0 5.9 6 11 6 11z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
    check: <path d="M20 6L9 17l-5-5" />,
    trophy: (
      <>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
        <path d="M5 5H3v2a3 3 0 0 0 4 2.8" />
        <path d="M19 5h2v2a3 3 0 0 1-4 2.8" />
      </>
    ),
    medal: (
      <>
        <path d="M8 3l4 6 4-6" />
        <circle cx="12" cy="14" r="5" />
        <path d="M12 12v4" />
      </>
    ),
    star: <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function MockOverviewScreen() {
  return (
    <div className="w-full max-w-[180px] rounded-2xl bg-white p-4 text-slate-950 shadow-lg">
      <Image
        src="/images/trackmesafe-logo.svg"
        alt="TrackMeSafe logo"
        width={52}
        height={52}
        className="h-14 w-14 rounded-2xl bg-slate-950 object-cover"
      />
      <p className="mt-4 text-lg font-bold leading-tight">TrackMeSafe</p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700">Emergency Alert System</p>
      <div className="mt-4 space-y-2">
        {["SOS Alerts", "Safe Routes", "Admin Monitoring"].map((item) => (
          <div key={item} className="rounded-lg bg-slate-100 px-3 py-2 text-[10px] font-medium text-slate-700">{item}</div>
        ))}
      </div>
    </div>
  );
}
