"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/lib/i18n/translations";

const languages: { code: Language; label: string }[] = [
  { code: "ro", label: "RO" },
  { code: "ru", label: "RU" },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3 sm:safe-top pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="pointer-events-auto glass rounded-full p-1 flex gap-1 sm:p-1.5 sm:gap-1.5 shadow-lg"
      >
        {languages.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => setLang(code)}
            className={`relative min-h-[40px] min-w-[40px] sm:touch-target px-5 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-semibold tracking-[0.15em] transition-colors duration-300 ${
              lang === code ? "text-solid-black" : "text-white/70 active:text-white"
            }`}
          >
            {lang === code && (
              <motion.div
                layoutId="lang-bg"
                className="absolute inset-0 bg-white rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </motion.div>
    </div>
  );
}
