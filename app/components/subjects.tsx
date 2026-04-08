"use client";

import { BookOpen, Languages, Calculator } from "lucide-react";
import AnimateIn from "./animate-in";

const subjects = [
  {
    icon: BookOpen,
    title: "Reading",
    desc: "Phonics, fluency & comprehension activities grounded in the Botswana curriculum.",
    color: "var(--color-reading)",
    bg: "bg-[#2196F3]/10",
    text: "text-[#2196F3]",
    border: "border-[#2196F3]/20",
  },
  {
    icon: Languages,
    title: "Vocabulary",
    desc: "Word-building and contextual exercises that grow with your child.",
    color: "var(--color-vocabulary)",
    bg: "bg-[#7C4DFF]/10",
    text: "text-[#7C4DFF]",
    border: "border-[#7C4DFF]/20",
  },
  {
    icon: Calculator,
    title: "Mathematics",
    desc: "Number sense, operations & problem-solving from Standard 1 through 4.",
    color: "var(--color-mathematics)",
    bg: "bg-[#009688]/10",
    text: "text-[#009688]",
    border: "border-[#009688]/20",
  },
];

export default function Subjects() {
  return (
    <section id="subjects" className="py-16 sm:py-20 px-6 bg-surface">
      <div className="mx-auto max-w-6xl">
        <AnimateIn direction="up">
          <p className="text-sm font-heading font-semibold uppercase tracking-widest text-sunrise text-center">
            Subjects
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-text-primary text-center tracking-tight">
            Curriculum-aligned content
          </h2>
          <p className="mt-4 text-base text-text-secondary font-body text-center max-w-xl mx-auto">
            Every lesson maps to the Botswana primary-school syllabus—so your
            child practises exactly what they need in school.
          </p>
        </AnimateIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {subjects.map((sub, i) => (
            <AnimateIn key={sub.title} direction="up" delay={i * 0.15}>
              <div
                className={`group relative rounded-2xl border ${sub.border} bg-white p-8 transition-all hover:shadow-lg hover:-translate-y-1`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${sub.bg} ${sub.text}`}
                >
                  <sub.icon size={28} strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 text-xl font-heading font-bold text-text-primary">
                  {sub.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary font-body leading-relaxed">
                  {sub.desc}
                </p> 
                {/* Coloured bottom accent bar */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[3px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: sub.color }}
                />
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
