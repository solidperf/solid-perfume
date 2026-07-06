"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import InstagramButton from "./InstagramButton";
import { useLanguage } from "@/context/LanguageContext";

export default function SpecialOffer() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="section-pad">
      <div className="max-w-4xl mx-auto">
        <motion.div
          whileInView={{ scale: [0.98, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-solid-graphite via-solid-black to-solid-graphite" />
          <div className="absolute inset-0 glow-border rounded-2xl sm:rounded-[2rem] pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-solid-silver/40 to-transparent" />

          <div className="relative px-5 sm:px-16 py-12 sm:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-4xl md:text-5xl font-light tracking-wide mb-5 sm:mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.offer.title}
            </motion.h2>

            <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-3 sm:mb-4 px-2">
              {t.offer.line1}
            </p>
            <p className="text-white/30 text-xs sm:text-sm mb-8 sm:mb-10">{t.offer.line2}</p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-2 sm:mb-3"
            >
              <span
                className="text-4xl sm:text-6xl md:text-7xl font-light text-gradient-silver tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.offer.price}
              </span>
            </motion.div>

            <p className="text-solid-silver text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-8 sm:mb-10">
              {t.offer.freeDelivery}
            </p>

            <div className="px-2 max-w-sm mx-auto">
              <InstagramButton size="large">{t.offer.cta}</InstagramButton>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
