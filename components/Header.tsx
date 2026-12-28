"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, Phone } from "lucide-react";
import { Link, usePathname } from "@/lib/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "@/components/LanguageToggle";

const navItems = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/work", key: "work" },
  { href: "/studio", key: "studio" },
  { href: "/reviews", key: "reviews" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0a0a0a]/80">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Kajim Events LTD"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[11px] font-medium uppercase tracking-[0.2em] transition-colors",
                  active ? "text-[#c89b3c]" : "text-[#a3a19a] hover:text-white"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageToggle />
          <a
            href={`tel:${site.phoneRaw}`}
            className="flex items-center gap-1.5 text-xs text-[#a3a19a] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phone}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-sm bg-[#c89b3c] px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-black transition hover:bg-[#f5a623]"
          >
            {t("book")}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0a0a0a] lg:hidden">
          <nav className="mx-auto flex max-w-[1400px] flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3 text-sm uppercase tracking-widest text-[#a3a19a] hover:text-white"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-4 flex items-center justify-between">
              <LanguageToggle />
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-sm bg-[#c89b3c] px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-black"
              >
                {t("book")}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}