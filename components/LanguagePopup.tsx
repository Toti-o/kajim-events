"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "@/lib/navigation";
import { useLocale } from "next-intl";

const STORAGE_KEY = "lang-chosen";

export function LanguagePopup() {
  const [show, setShow] = useState(false);
  const [suggested, setSuggested] = useState<"en" | "sw">("en");
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const chosen = localStorage.getItem(STORAGE_KEY);
    if (!chosen) {
      const navLang = (navigator.language || "en").toLowerCase();
      setSuggested(navLang.startsWith("sw") ? "sw" : "en");
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const choose = (lang: "en" | "sw") => {
    localStorage.setItem(STORAGE_KEY, lang);
    setShow(false);
    if (lang !== locale) {
      router.replace(pathname, { locale: lang });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-sm border border-[#c89b3c]/30 bg-[#0a0a0a] p-8 shadow-2xl">
        <h2 className="text-center text-lg font-bold tracking-wide text-white">
          Choose your language
        </h2>
        <p className="mt-1 text-center text-sm text-[#a3a19a]">
          Chagua lugha yako
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => choose("en")}
            className={
              "border px-4 py-3 text-sm font-semibold transition-colors " +
              (suggested === "en"
                ? "border-[#c89b3c] bg-[#c89b3c] text-black"
                : "border-white/15 bg-transparent text-white hover:border-[#c89b3c]")
            }
          >
            English
          </button>
          <button
            type="button"
            onClick={() => choose("sw")}
            className={
              "border px-4 py-3 text-sm font-semibold transition-colors " +
              (suggested === "sw"
                ? "border-[#c89b3c] bg-[#c89b3c] text-black"
                : "border-white/15 bg-transparent text-white hover:border-[#c89b3c]")
            }
          >
            Kiswahili
          </button>
        </div>
      </div>
    </div>
  );
}