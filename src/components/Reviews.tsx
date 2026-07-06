"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function Reviews() {
  const { t } = useLanguage();

  return (
    <AnimatedSection className="section-pad">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-20">
          <p className="text-solid-silver text-sm tracking-[0.3em] uppercase mb-4">
            {t.reviews.label}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.reviews.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {t.reviews.items.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10"
            >
              <div className="flex gap-1 mb-4 sm:mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-solid-silver text-solid-silver" />
                ))}
              </div>
              <p className="text-white/60 text-sm sm:text-sm leading-relaxed mb-5 sm:mb-6">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium tracking-wide">{review.name}</span>
                <span className="text-xs text-solid-silver/60 tracking-wider">
                  {review.fragrance}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
