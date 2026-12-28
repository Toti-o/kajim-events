"use client";

import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNav: (next: number) => void;
};

export function Lightbox({ images, index, onClose, onNav }: Props) {
  const open = index !== null;

  const next = useCallback(() => {
    if (index === null) return;
    onNav((index + 1) % images.length);
  }, [index, images.length, onNav]);

  const prev = useCallback(() => {
    if (index === null) return;
    onNav((index - 1 + images.length) % images.length);
  }, [index, images.length, onNav]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, next, prev]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95 p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-6 top-6 z-10 text-white/70 hover:text-white"
      >
        <X className="h-7 w-7" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label="Previous"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <ChevronLeft className="h-10 w-10" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label="Next"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <ChevronRight className="h-10 w-10" />
      </button>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={images[index]}
        alt=""
        className="max-h-[92vh] max-w-[92vw] object-contain"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}