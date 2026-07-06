"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative py-16 sm:py-24 px-5 sm:px-6 border-t border-white/[0.06] safe-bottom">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl sm:text-5xl font-light tracking-[0.3em] text-gradient-silver mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            SOLID
          </h2>

          <p className="text-white/40 text-sm leading-relaxed max-w-md mx-auto mb-10">
            {t.footer.description}
          </p>

          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-[52px] px-8 py-4 rounded-2xl sm:rounded-full glass active:bg-white/[0.06] text-base font-medium tracking-wide"
          >
            <Instagram className="w-6 h-6 text-solid-silver shrink-0" />
            {t.footer.instagram}
          </motion.a>

          <div className="mt-16 pt-8 border-t border-white/[0.06]">
            <p className="text-white/20 text-xs tracking-wider">
              &copy; {new Date().getFullYear()} SOLID. {t.footer.copyright}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
