"use client";

import Image from "next/image";
import AnimateIn from "./animate-in";

export default function CTAFooter() {
  return (
    <>
      {/* ── CTA ── */}
      <section
        id="download"
        className="relative py-16 sm:py-24 px-6 bg-gradient-to-b from-surface to-white overflow-hidden"
      >
        {/* Decorative blurs */}
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] rounded-full bg-sunrise/5 blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] rounded-full bg-kgotla/5 blur-[80px]" />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <AnimateIn direction="up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary tracking-tight leading-tight">
              Give your child the start{" "}
              <span className="font-serif italic font-normal text-text-secondary">
                they deserve
              </span>
            </h2>
          </AnimateIn>
          <AnimateIn direction="up" delay={0.12}>
            <p className="mt-6 text-base sm:text-lg text-text-secondary font-body max-w-md mx-auto leading-relaxed">
              ThutoHub is free to download. Set up takes less than two minutes.
            </p>
          </AnimateIn>
          <AnimateIn direction="up" delay={0.24}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-kgotla text-white text-base font-heading font-semibold hover:bg-[#095e43] transition-colors shadow-lg shadow-kgotla/25"
              >
                Download for Android
              </a>
            </div>
          </AnimateIn>
          {/* QR placeholder */}
          <AnimateIn direction="up" delay={0.36}>
            <div className="mt-10 inline-flex flex-col items-center">
              <div className="h-28 w-28 rounded-xl border-2 border-dashed border-divider flex items-center justify-center">
                <span className="text-[10px] text-text-secondary/40 font-body">
                  QR code
                </span>
              </div>
              <p className="mt-2 text-xs text-text-secondary/50 font-body">
                Scan to download
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-divider bg-white py-12 px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <Image
              src="/logo-full-trimmed.png"
              alt="ThutoHub"
              width={90}
              height={80}
              className="h-20 w-auto"
            />
          </a>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-6 text-sm font-body text-text-secondary">
            <a href="#features" className="hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#subjects" className="hover:text-text-primary transition-colors">
              Subjects
            </a>
            <a href="#parents" className="hover:text-text-primary transition-colors">
              For Parents
            </a>
            <a href="#" className="hover:text-text-primary transition-colors">
              Privacy Policy
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-text-secondary/60 font-body">
            &copy; {new Date().getFullYear()} ThutoHub. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
