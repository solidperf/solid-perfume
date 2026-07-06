"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function MobileOrderBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden pointer-events-none">
      <div className="safe-bottom px-4 pb-3 pt-2 pointer-events-auto">
        <motion.a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-3 w-full min-h-[56px] rounded-2xl bg-white text-solid-black font-semibold text-base shadow-[0_-4px_40px_rgba(0,0,0,0.5)] active:bg-white/90"
        >
          <Instagram className="w-6 h-6 shrink-0" />
          <span>{t.buttons.orderInstagram}</span>
        </motion.a>
      </div>
    </div>
  );
}
