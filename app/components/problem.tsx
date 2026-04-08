"use client";

import AnimateIn from "./animate-in";

export default function Problem() {
  return (
    <section className="py-16 sm:py-20 px-6 bg-surface">
      <div className="mx-auto max-w-3xl text-center">
        <AnimateIn direction="up">
          <p className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-text-primary leading-snug tracking-tight">
            Most learning apps teach to{" "}
            <span className="font-serif italic font-normal text-text-secondary">
              a grade level.
            </span>
          </p>
        </AnimateIn>
        <AnimateIn direction="up" delay={0.12}>
          <p className="mt-6 text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-text-primary leading-snug tracking-tight">
            Your child doesn&apos;t fit neatly into one.
          </p>
        </AnimateIn>
        <AnimateIn direction="up" delay={0.24}>
          <p className="mt-8 text-base sm:text-lg text-text-secondary font-body max-w-xl mx-auto leading-relaxed">
            ThutoHub finds what each child knows and what they need to learn
            next—then adapts every lesson to meet them right there.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
