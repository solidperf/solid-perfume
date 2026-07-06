"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useCallback } from "react";
import InstagramButton from "./InstagramButton";
import { useLanguage } from "@/context/LanguageContext";
import type { Perfume } from "@/lib/perfumes";

interface ProductModalProps {
  perfume: Perfume | null;
  perfumes: Perfume[];
  onClose: () => void;
  onSelect: (perfume: Perfume) => void;
}

export default function ProductModal({
  perfume,
  perfumes,
  onClose,
  onSelect,
}: ProductModalProps) {
  const { t } = useLanguage();

  const currentIndex = perfume ? perfumes.findIndex((p) => p.id === perfume.id) : -1;

  const goTo = useCallback(
    (direction: -1 | 1) => {
      if (currentIndex < 0 || perfumes.length === 0) return;
      const nextIndex = (currentIndex + direction + perfumes.length) % perfumes.length;
      onSelect(perfumes[nextIndex]);
    },
    [currentIndex, perfumes, onSelect]
  );

  useEffect(() => {
    if (!perfume) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [perfume]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goTo(-1);
      if (e.key === "ArrowRight") goTo(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, goTo]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60) goTo(1);
    else if (info.offset.x > 60) goTo(-1);
  };

  const description = perfume
    ? t.perfumes[perfume.id as keyof typeof t.perfumes]?.description ?? ""
    : "";

  return (
    <AnimatePresence>
      {perfume && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

          <motion.div
            key={perfume.id}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-lg glass glow-border-active rounded-t-3xl sm:rounded-3xl max-h-[92dvh] scroll-touch flex flex-col"
          >
            <div className="sticky top-0 z-20 flex justify-end p-3 bg-solid-black/40 backdrop-blur-md rounded-t-3xl shrink-0">
              <button
                onClick={onClose}
                className="touch-target w-12 h-12 flex items-center justify-center rounded-full bg-black/70 border border-white/10"
                aria-label={t.buttons.close}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto scroll-touch flex-1 min-h-0">
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
                className="relative w-full h-[min(45vh,320px)] sm:h-[380px] bg-solid-graphite shrink-0 touch-pan-y"
              >
                <Image
                  src={perfume.image}
                  alt={perfume.code}
                  fill
                  unoptimized
                  className="object-contain p-4 pointer-events-none select-none"
                  sizes="(max-width: 640px) 100vw, 512px"
                  priority
                  draggable={false}
                />
              </motion.div>

              {perfumes.length > 1 && (
                <div className="flex items-center justify-between px-4 py-3">
                  <button
                    onClick={() => goTo(-1)}
                    className="touch-target w-12 h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/10 active:bg-white/20"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <span className="text-xs text-white/40 tracking-widest">
                    {currentIndex + 1} / {perfumes.length}
                  </span>
                  <button
                    onClick={() => goTo(1)}
                    className="touch-target w-12 h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/10 active:bg-white/20"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              )}

              <div className="px-5 sm:px-8 pb-8 safe-bottom">
                <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-4">
                  <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase">
                    {perfume.inspiredBy}
                  </p>
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-light tracking-[0.15em] mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {perfume.code}
                </h3>

                <p className="text-solid-silver-light text-xl font-semibold mb-4">
                  {t.collection.price}
                </p>

                <p className="text-white/60 text-base leading-relaxed mb-6">{description}</p>

                <InstagramButton className="w-full">{t.buttons.orderInstagram}</InstagramButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
