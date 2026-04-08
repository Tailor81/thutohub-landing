"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Star,
  BookOpen,
} from "lucide-react";
import AnimateIn from "./animate-in";

const features = [
  {
    icon: ShieldCheck,
    title: "PIN-protected portal",
    desc: "Only parents access the dashboard — kids stay in the learning zone.",
  },
  {
    icon: BarChart3,
    title: "Weekly progress reports",
    desc: "See what your child is mastering and where they need support.",
  },
  {
    icon: Bell,
    title: "Smart notifications",
    desc: "Alerts for milestones, streaks and areas that need attention.",
  },
];

/* ── Carousel screen placeholders ─────────────────────── */
const screens = [
  {
    id: "overview",
    label: "Overview",
    icon: BarChart3,
    accent: "#0B6E4F",
    bars: [75, 60, 85],
    subjects: ["Reading", "Vocabulary", "Maths"],
  },
  {
    id: "progress",
    label: "Progress",
    icon: TrendingUp,
    accent: "#2196F3",
    bars: [90, 45, 70],
    subjects: ["Phonics", "Spelling", "Numbers"],
  },
  {
    id: "achievements",
    label: "Achievements",
    icon: Star,
    accent: "#F4631E",
    bars: [100, 80, 55],
    subjects: ["5-day streak", "Chapter clear", "Quiz ace"],
  },
  {
    id: "lessons",
    label: "Lesson Plan",
    icon: BookOpen,
    accent: "#7C4DFF",
    bars: [40, 65, 95],
    subjects: ["Due today", "In progress", "Complete"],
  },
];

function DashboardScreen({ screen }: { screen: typeof screens[0] }) {
  return (
    <div
      className="w-full aspect-[9/16] max-w-[260px] rounded-[28px] border-[5px] overflow-hidden shadow-2xl flex flex-col"
      style={{ borderColor: `${screen.accent}25` }}
    >
      {/* Fake status bar */}
      <div className="h-6 bg-gray-900 flex items-center justify-center shrink-0">
        <div className="w-12 h-1.5 rounded-full bg-gray-700" />
      </div>

      {/* Header */}
      <div className="px-5 pt-4 pb-3 bg-white border-b border-gray-100 shrink-0">
        <p className="text-[10px] font-body text-text-secondary uppercase tracking-wider">
          Parent Dashboard
        </p>
        <div className="flex items-center gap-2 mt-1">
          <screen.icon size={16} style={{ color: screen.accent }} strokeWidth={2} />
          <p className="text-sm font-heading font-bold text-text-primary">
            {screen.label}
          </p>
        </div>
      </div>

      {/* Content — fake bar chart */}
      <div className="flex-1 bg-surface px-5 py-4 flex flex-col justify-center gap-4">
        {screen.bars.map((pct, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-heading font-semibold text-text-primary/70">
                {screen.subjects[i]}
              </span>
              <span
                className="text-[10px] font-heading font-bold"
                style={{ color: screen.accent }}
              >
                {pct}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: screen.accent }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}

        {/* Fake cards */}
        <div className="space-y-2 mt-2">
          <div className="h-10 rounded-xl bg-white border border-gray-100 shadow-sm" />
          <div className="h-10 rounded-xl bg-white border border-gray-100 shadow-sm" />
        </div>
      </div>
    </div>
  );
}

export default function ForParents() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setActive((p) => (p + 1) % screens.length),
    []
  );
  const prev = () => setActive((p) => (p - 1 + screens.length) % screens.length);

  // Auto-cycle every 4s
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [paused, next]);

  const screen = screens[active];

  return (
    <section id="parents" className="py-16 sm:py-20 px-6 bg-white overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Left — carousel phone */}
          <AnimateIn direction="left">
            <div
              className="flex flex-col items-center gap-5"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={screen.id}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <DashboardScreen screen={screen} />
                  </motion.div>
                </AnimatePresence>

                {/* Glow */}
                <div
                  className="absolute -inset-6 -z-10 rounded-[40px] blur-3xl opacity-20 transition-colors duration-500"
                  style={{ backgroundColor: screen.accent }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  className="h-8 w-8 rounded-full border border-divider flex items-center justify-center text-text-secondary hover:bg-surface transition-colors"
                  aria-label="Previous screen"
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="flex gap-1.5">
                  {screens.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => setActive(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === active ? "w-5" : "w-1.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                      style={i === active ? { backgroundColor: screen.accent } : undefined}
                      aria-label={s.label}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="h-8 w-8 rounded-full border border-divider flex items-center justify-center text-text-secondary hover:bg-surface transition-colors"
                  aria-label="Next screen"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </AnimateIn>

          {/* Right — copy + feature list */}
          <AnimateIn direction="right">
            <p className="text-sm font-heading font-semibold uppercase tracking-widest text-sunrise">
              For Parents
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-text-primary tracking-tight">
              Stay in the loop — without hovering
            </h2>
            <p className="mt-4 text-base text-text-secondary font-body leading-relaxed max-w-md">
              A dedicated parent portal lets you monitor progress, manage
              settings, and celebrate your child&apos;s wins.
            </p>

            <div className="mt-8 space-y-5">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-kgotla/10 text-kgotla">
                    <f.icon size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-bold text-text-primary">
                      {f.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-text-secondary font-body">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
