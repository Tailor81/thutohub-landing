"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#040f0b]">
      {/* 3D canvas */}
      <HeroScene />

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040f0b]/40 via-transparent to-[#040f0b]/70 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl text-center px-6 py-32">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight"
        >
          Learning that starts where{" "}
          <span className="font-serif italic font-normal text-white/80">
            your child
          </span>{" "}
          actually is
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 mx-auto max-w-xl text-lg sm:text-xl text-white/70 font-body leading-relaxed"
        >
          Adaptive lessons in Reading, Vocabulary and Mathematics.
          Built for Botswana, Standard 1 to 4.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#download"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-sunrise text-white text-base font-heading font-semibold hover:bg-[#d9551a] transition-colors shadow-lg shadow-sunrise/25"
          >
            Download for Android
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full border-2 border-white/20 text-white text-base font-heading font-semibold hover:bg-white/10 transition-colors"
          >
            Learn More
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="text-white/40" size={28} />
      </motion.div>
    </section>
  );
}
