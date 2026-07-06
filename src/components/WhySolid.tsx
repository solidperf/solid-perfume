"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  Hand,
  Luggage,
  Sparkles,
  Timer,
  ShieldCheck,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Sparkles, ShieldCheck, Luggage, Timer, Hand, Droplets];

export default function WhySolid() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="section-pad">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-20">
          <p className="text-solid-silver text-sm tracking-[0.3em] uppercase mb-4">
            {t.why.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.why.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {t.why.features.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group glass rounded-2xl sm:rounded-3xl p-6 sm:p-10"
              >
                <div className="mb-5 sm:mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10">
                  <Icon className="w-6 h-6 text-solid-silver" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2 tracking-wide">{feature.title}</h3>
                <p className="text-white/50 text-sm sm:text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
