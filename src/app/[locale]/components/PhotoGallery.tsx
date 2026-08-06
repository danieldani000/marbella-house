"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PHOTO_IDS } from "./photoData";

export default function PhotoGallery() {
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
    <div className="pt-9 pb-9 border-b border-border">
      <h2 className="text-[21px] font-semibold m-0 mb-5">{t("photos.title")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {PHOTO_IDS.map((id, i) => (
          <figure key={id} className="m-0 cursor-pointer" onClick={() => setLightbox(i)}>
            <Image
              src={`/photos/${id}.jpeg`}
              alt={caption(id)}
              width={400}
              height={300}
              className="w-full aspect-[4/3] object-cover rounded-[10px] block"
            />
            <figcaption className="text-[13px] text-subtle mt-1.5">{caption(id)}</figcaption>
          </figure>
        ))}
      </div>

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
    </div>
  );
}
