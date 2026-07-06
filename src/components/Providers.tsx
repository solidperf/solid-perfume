"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileOrderBar from "@/components/MobileOrderBar";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <LanguageSwitcher />
      {children}
      <MobileOrderBar />
    </LanguageProvider>
  );
}
