"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "@/lib/constants";

interface InstagramButtonProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "large";
}

export default function InstagramButton({
  children,
  className = "",
  size = "default",
}: InstagramButtonProps) {
  const sizeClasses =
    size === "large"
      ? "min-h-[56px] px-8 py-4 text-base sm:text-lg w-full sm:w-auto"
      : "min-h-[52px] px-8 py-4 text-base sm:text-base w-full sm:w-auto";

  return (
    <motion.a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex items-center justify-center gap-3 rounded-2xl sm:rounded-full bg-white text-solid-black font-semibold tracking-wide transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] active:bg-white/90 ${sizeClasses} ${className}`}
    >
      <Instagram className="w-6 h-6 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110 shrink-0" />
      {children}
    </motion.a>
  );
}
