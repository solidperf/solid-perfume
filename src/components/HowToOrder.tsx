"use client";

import { motion } from "framer-motion";
import { MessageCircle, Package, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Sparkles, MessageCircle, Package];

export default function HowToOrder() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="section-pad">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-20">
          <p className="text-solid-silver text-sm tracking-[0.3em] uppercase mb-4">
            {t.howTo.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.howTo.title}
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:gap-8">
          {t.howTo.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <div key={step.title}>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-10"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="text-solid-silver/30 text-2xl sm:text-4xl font-light tabular-nums shrink-0 pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-solid-silver" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-semibold tracking-wide mb-1.5">{step.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>

                {index < t.howTo.steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center py-2"
                  >
                    <div className="w-px h-8 bg-gradient-to-b from-solid-silver/30 to-transparent" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
