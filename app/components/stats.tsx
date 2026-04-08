"use client";

import AnimateIn from "./animate-in";
import CountUp from "./count-up";

const stats = [
  { target: 3, suffix: " Subjects", label: "Reading, Vocabulary & Maths" },
  { target: 4, suffix: " Standards", label: "Botswana primary Standards 1–4" },
  { target: 120, suffix: "+ Lessons", label: "Adaptive, curriculum-aligned" },
  { target: 10, suffix: " Achievement Levels", label: "Stars, streaks & badges" },
];

export default function Stats() {
  return (
    <section className="py-16 sm:py-20 px-6 bg-[#062e20]">
      <div className="mx-auto max-w-6xl">
        <AnimateIn direction="up">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white text-center tracking-tight">
            ThutoHub at a glance
          </h2>
        </AnimateIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} direction="up" delay={i * 0.1}>
              <div className="text-center">
                <div className="text-4xl sm:text-5xl font-heading font-bold text-white">
                  <CountUp
                    target={stat.target}
                    suffix={stat.suffix}
                    duration={1.8}
                  />
                </div>
                <p className="mt-2 text-sm text-white/50 font-body">
                  {stat.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
