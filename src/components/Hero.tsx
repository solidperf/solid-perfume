"use client";

import { motion } from "framer-motion";
import InstagramButton from "./InstagramButton";
import ParticlesBackground from "./ParticlesBackground";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex flex-col items-center px-5 sm:px-6 overflow-hidden pt-[4.25rem] pb-4 sm:min-h-[100dvh] sm:justify-center sm:pt-0 sm:pb-0">
      <div className="absolute inset-0 bg-gradient-to-b from-solid-black via-solid-graphite to-solid-black" />
      <ParticlesBackground />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(600px,100vw)] h-[min(600px,100vw)] rounded-full bg-white/[0.02] blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-3xl px-2"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="font-display text-[3.25rem] min-[400px]:text-[4rem] sm:text-[6rem] md:text-[8rem] font-light tracking-[0.2em] sm:tracking-[0.4em] text-gradient-silver leading-none mb-3 sm:mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          SOLID
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-base sm:text-xl md:text-2xl font-light tracking-[0.12em] sm:tracking-[0.2em] uppercase text-solid-silver mb-2 sm:mb-4 leading-snug"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-sm sm:text-base text-white/50 font-light tracking-wide max-w-[280px] sm:max-w-md mb-0 sm:mb-12 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="hidden sm:block w-full max-w-sm px-2 mt-10"
        >
          <InstagramButton size="large">{t.hero.cta}</InstagramButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-transparent via-solid-silver/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
