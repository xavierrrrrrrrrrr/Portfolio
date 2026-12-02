"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageWidget({ className = "" }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#1f2119]/10 bg-white/70 p-1 text-xs font-editorial-mono text-[#1f2119] shadow-sm backdrop-blur-md select-none ${className}`}
      role="group"
      aria-label="Language Selector"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`px-2.5 py-1 rounded-full transition-all font-bold tracking-wider cursor-pointer ${
          language === "en"
            ? "bg-[#1f2119] text-white shadow-xs"
            : "text-[#716d5e] hover:text-[#1f2119]"
        }`}
      >
        EN
      </button>
      <span className="text-[#d2c9b4] px-0.5">/</span>
      <button
        type="button"
        onClick={() => setLanguage("fr")}
        aria-pressed={language === "fr"}
        className={`px-2.5 py-1 rounded-full transition-all font-bold tracking-wider cursor-pointer ${
          language === "fr"
            ? "bg-[#1f2119] text-white shadow-xs"
            : "text-[#716d5e] hover:text-[#1f2119]"
        }`}
      >
        FR
      </button>
    </div>
  );
}
