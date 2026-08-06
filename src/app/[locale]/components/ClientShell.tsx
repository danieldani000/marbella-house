"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PHOTO_IDS } from "./photoData";

export default function ClientShell() {
  const t = useTranslations();
  const [lightbox, setLightbox] = useState(-1);

  const step = useCallback((d: number) => {
    setLightbox((i) => (i + d + PHOTO_IDS.length) % PHOTO_IDS.length);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox < 0) return;
      if (e.key === "Escape") setLightbox(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, step]);

  const caption = (id: string) => t(`photoCaptions.${id}`);

  return (
    <>
      {/* Hero photo grid */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-2xl overflow-hidden">
          <Image
            src="/photos/p04.jpeg"
            alt={caption("p04")}
            width={800}
            height={600}
            onClick={() => setLightbox(0)}
            priority
            className="w-full h-full min-h-[280px] md:min-h-[420px] object-cover block cursor-pointer md:row-span-2"
          />
          <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-2">
            <Image src="/photos/p08.jpeg" alt={caption("p08")} width={400} height={300} onClick={() => setLightbox(0)} priority className="w-full h-full object-cover block cursor-pointer" />
            <Image src="/photos/p19.jpeg" alt={caption("p19")} width={400} height={300} onClick={() => setLightbox(0)} priority className="w-full h-full object-cover block cursor-pointer" />
            <Image src="/photos/p22.jpeg" alt={caption("p22")} width={400} height={300} onClick={() => setLightbox(0)} className="w-full h-full object-cover block cursor-pointer" />
            <Image src="/photos/p09.jpeg" alt={caption("p09")} width={400} height={300} onClick={() => setLightbox(0)} className="w-full h-full object-cover block cursor-pointer" />
          </div>
        </div>
        <button
          onClick={() => setLightbox(0)}
          className="absolute right-4 bottom-4 bg-white border border-text rounded-lg py-2 px-3.5 text-sm font-semibold cursor-pointer hover:bg-bg-hover transition-colors"
          style={{ fontFamily: "inherit" }}
        >
          {t("hero.showPhotos", { count: PHOTO_IDS.length })}
        </button>
      </div>

      {/* Lightbox */}
      {lightbox >= 0 && (
        <div
          onClick={() => setLightbox(-1)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-10"
          style={{ background: "rgba(17,17,17,0.94)" }}
        >
          <Image
            src={`/photos/${PHOTO_IDS[lightbox]}.jpeg`}
            alt={caption(PHOTO_IDS[lightbox])}
            width={1200}
            height={800}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[88%] max-h-[78vh] rounded-lg object-contain"
          />
          <div className="text-white text-sm mt-3.5 text-center">
            {caption(PHOTO_IDS[lightbox])} · {lightbox + 1} / {PHOTO_IDS.length}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="bg-white/[0.14] text-white border-0 rounded-full w-11 h-11 text-lg cursor-pointer">‹</button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="bg-white/[0.14] text-white border-0 rounded-full w-11 h-11 text-lg cursor-pointer">›</button>
            <button onClick={() => setLightbox(-1)} className="bg-white/[0.14] text-white border-0 rounded-[22px] h-11 px-[18px] text-sm cursor-pointer" style={{ fontFamily: "inherit" }}>{t("photos.close")}</button>
          </div>
        </div>
      )}
    </>
  );
}
