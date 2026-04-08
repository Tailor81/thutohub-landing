"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardCheck, Route, Trophy, ChevronLeft, ChevronRight } from "lucide-react";
import AnimateIn from "./animate-in";

const steps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Take a Diagnostic",
    desc: "A short, adaptive quiz figures out exactly where your child stands in each subject — no guesswork, no grade assumptions.",
    // Replace these with real screenshot paths when available
    screens: [
      { src: "/screenshots/diagnostic-1.png", alt: "Diagnostic quiz question" },
      { src: "/screenshots/diagnostic-2.png", alt: "Skill level result" },
    ],
    accent: "#0B6E4F",
  },
  {
    icon: Route,
    number: "02",
    title: "Learn on a Personal Path",
    desc: "Every lesson adapts in real time. Struggling? It slows down. Flying ahead? New challenges unlock automatically.",
    screens: [
      { src: "/screenshots/lesson-1.png", alt: "Personalised lesson" },
      { src: "/screenshots/lesson-2.png", alt: "Adaptive difficulty" },
    ],
    accent: "#2196F3",
  },
  {
    icon: Trophy,
    number: "03",
    title: "Earn Rewards & Track Progress",
    desc: "Stars, streaks and achievements keep kids hooked. Parents see real data — not just 'great job' stickers.",
    screens: [
      { src: "/screenshots/rewards-1.png", alt: "Achievement unlocked" },
      { src: "/screenshots/rewards-2.png", alt: "Progress dashboard" },
    ],
    accent: "#F4631E",
  },
];

/* ── Placeholder screen when no screenshot exists yet ─── */
function ScreenPlaceholder({ step, index }: { step: typeof steps[0]; index: number }) {
  return (
    <div
      className="relative w-full aspect-[9/16] max-w-[260px] rounded-[28px] border-[5px] overflow-hidden shadow-2xl"
      style={{ borderColor: `${step.accent}30` }}
    >
      {/* Fake status bar */}
      <div className="h-6 bg-gray-900 flex items-center justify-center">
        <div className="w-12 h-1.5 rounded-full bg-gray-700" />
      </div>
      {/* Content area */}
      <div
        className="flex-1 h-full flex flex-col items-center justify-center gap-3 px-4"
        style={{ backgroundColor: `${step.accent}08` }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: `${step.accent}15` }}
        >
          <step.icon size={24} style={{ color: step.accent }} strokeWidth={1.6} />
        </div>
        <p className="text-xs font-heading font-semibold text-text-primary/60 text-center">
          {step.screens[index]?.alt ?? step.title}
        </p>
        <div className="space-y-2 w-full">
          <div className="h-2 rounded-full bg-gray-200 w-3/4 mx-auto" />
          <div className="h-2 rounded-full bg-gray-200 w-1/2 mx-auto" />
          <div className="h-8 rounded-lg bg-gray-100 w-full mt-3" />
          <div className="h-8 rounded-lg bg-gray-100 w-full" />
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [screenIdx, setScreenIdx] = useState(0);
  const step = steps[active];

  const goToStep = (i: number) => {
    setActive(i);
    setScreenIdx(0);
  };

  const prevScreen = () =>
    setScreenIdx((p) => (p - 1 + step.screens.length) % step.screens.length);
  const nextScreen = () =>
    setScreenIdx((p) => (p + 1) % step.screens.length);

  return (
    <section id="features" className="py-16 sm:py-20 px-6 bg-white">
      <div className="mx-auto max-w-6xl">
        <AnimateIn direction="up">
          <p className="text-sm font-heading font-semibold uppercase tracking-widest text-sunrise text-center">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-text-primary text-center tracking-tight">
            See the platform in action
          </h2>
        </AnimateIn>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px] items-start">
          {/* Left — step selector + description */}
          <div className="space-y-3">
            {steps.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.number}
                  onClick={() => goToStep(i)}
                  className={`w-full text-left rounded-2xl border p-5 transition-all ${
                    isActive
                      ? "border-transparent shadow-lg bg-white ring-1 ring-black/5"
                      : "border-divider bg-surface hover:border-transparent hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: isActive ? `${s.accent}15` : undefined,
                        color: isActive ? s.accent : "#999",
                      }}
                    >
                      <s.icon size={20} strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[10px] font-heading font-bold uppercase tracking-wider"
                          style={{ color: isActive ? s.accent : "#aaa" }}
                        >
                          Step {s.number}
                        </span>
                      </div>
                      <h3 className={`text-base font-heading font-bold mt-0.5 ${isActive ? "text-text-primary" : "text-text-secondary"}`}>
                        {s.title}
                      </h3>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.p
                        key={s.number}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="text-sm text-text-secondary font-body leading-relaxed mt-3 pl-14 overflow-hidden"
                      >
                        {s.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right — interactive phone mockup */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active}-${screenIdx}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ScreenPlaceholder step={step} index={screenIdx} />
                </motion.div>
              </AnimatePresence>

              {/* Glow behind phone */}
              <div
                className="absolute -inset-6 -z-10 rounded-[40px] blur-3xl opacity-20"
                style={{ backgroundColor: step.accent }}
              />
            </div>

            {/* Screen nav arrows + dots */}
            {step.screens.length > 1 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={prevScreen}
                  className="h-8 w-8 rounded-full border border-divider flex items-center justify-center text-text-secondary hover:bg-surface transition-colors"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-1.5">
                  {step.screens.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setScreenIdx(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === screenIdx
                          ? "w-5"
                          : "w-1.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                      style={i === screenIdx ? { backgroundColor: step.accent } : undefined}
                      aria-label={`Screenshot ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextScreen}
                  className="h-8 w-8 rounded-full border border-divider flex items-center justify-center text-text-secondary hover:bg-surface transition-colors"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
