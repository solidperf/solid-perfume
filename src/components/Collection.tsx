"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import ProductModal from "./ProductModal";
import { useLanguage } from "@/context/LanguageContext";
import type { Perfume } from "@/lib/perfumes";

interface CollectionProps {
  perfumes: Perfume[];
}

export default function Collection({ perfumes }: CollectionProps) {
  const [selected, setSelected] = useState<Perfume | null>(null);
  const { t } = useLanguage();

  return (
    <>
    <AnimatedSection className="section-pad">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-20">
          <p className="text-solid-silver text-xs sm:text-sm tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
            {t.collection.label}
          </p>
          <h2
            className="text-2xl sm:text-4xl md:text-5xl font-light tracking-wide"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t.collection.title}
          </h2>
        </div>

          {perfumes.length === 0 ? (
            <div className="glass rounded-3xl p-8 sm:p-12 text-center">
              <p className="text-white/40 text-sm leading-relaxed">{t.collection.empty}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {perfumes.map((perfume, index) => (
                <motion.button
                  key={perfume.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected(perfume)}
                  className="group text-left glass active:bg-white/[0.06] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-solid-graphite">
                    <Image
                      src={perfume.image}
                      alt={perfume.code}
                      fill
                      loading="lazy"
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-solid-black/90 via-solid-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                      <p className="text-[9px] sm:text-xs text-solid-silver tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-0.5">
                        {t.collection.inspiredBy}
                      </p>
                      <p className="text-[10px] sm:text-xs text-white/70 mb-1 line-clamp-2 leading-tight">
                        {perfume.inspiredBy}
                      </p>
                      <h3
                        className="text-sm sm:text-xl font-light tracking-[0.12em] sm:tracking-[0.15em] mb-1"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {perfume.code}
                      </h3>
                      <p className="text-xs sm:text-sm text-solid-silver-light font-semibold">
                        {t.collection.price}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </AnimatedSection>

      <ProductModal
        perfume={selected}
        perfumes={perfumes}
        onClose={() => setSelected(null)}
        onSelect={setSelected}
      />
    </>
  );
}
