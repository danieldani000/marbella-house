"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const PHOTOS: [string, string][] = [
  ["p04", "Terrasse — salle à manger extérieure"],
  ["p05", "Terrasse — salon de jardin"],
  ["p03", "Terrasse — coin détente"],
  ["p02", "Terrasse sur le toit"],
  ["p07", "Terrasse — vue dégagée"],
  ["p26", "Terrasse au soleil"],
  ["p55", "Terrasse — coin détente"],
  ["p20", "Vue depuis la terrasse"],
  ["p19", "Vue sur la piscine depuis le balcon"],
  ["p51", "Vue sur la résidence"],
  ["p52", "Vue sur la piscine et les jardins"],
  ["p53", "Vue sur la piscine"],
  ["p54", "Vue sur les jardins"],
  ["p57", "Vue depuis la terrasse"],
  ["p31", "Balcon"],
  ["p44", "Balcon de la chambre"],
  ["p45", "Balcon de la chambre"],
  ["p74", "Vue depuis la véranda"],
  ["p21", "Jardins de la résidence"],
  ["p06", "La résidence"],
  ["p56", "Pelouse du jardin"],
  ["p58", "Jardins de la résidence"],
  ["p59", "La maison côté jardin"],
  ["p60", "La maison"],
  ["p61", "Façade et pergola"],
  ["p63", "Jardin privatif"],
  ["p62", "Terrasse sous pergola"],
  ["p71", "Terrasse sous pergola"],
  ["p75", "Terrasse couverte"],
  ["p76", "Table de jardin sous la pergola"],
  ["p35", "Vue sur le jardin"],
  ["p37", "Vue sur le jardin"],
  ["p11", "Vue sur les jardins"],
  ["p12", "Vue sur les jardins"],
  ["p08", "Séjour et salle à manger"],
  ["p28", "Séjour avec cheminée"],
  ["p64", "Salon"],
  ["p65", "Salon — coin TV"],
  ["p66", "Salon"],
  ["p68", "Salon avec cheminée"],
  ["p73", "Séjour lumineux"],
  ["p67", "Salle à manger et entrée"],
  ["p09", "Cuisine équipée"],
  ["p69", "Cuisine"],
  ["p78", "Cuisine équipée"],
  ["p80", "Cuisine — accès véranda"],
  ["p22", "Chambre avec penderie"],
  ["p25", "Chambre principale"],
  ["p34", "Chambre principale"],
  ["p36", "Chambre principale"],
  ["p72", "Chambre double"],
  ["p27", "Chambre"],
  ["p38", "Chambre avec coin bureau"],
  ["p39", "Chambre"],
  ["p40", "Chambre"],
  ["p41", "Chambre — lits jumeaux"],
  ["p42", "Chambre avec accès terrasse"],
  ["p43", "Chambre"],
  ["p10", "Véranda"],
  ["p13", "Véranda — coin bureau"],
  ["p15", "Coin bureau"],
  ["p16", "Véranda lumineuse"],
  ["p77", "Coin bureau"],
  ["p79", "Véranda — coin repas"],
  ["p17", "Salle de bain"],
  ["p46", "Salle de bain"],
  ["p47", "Douche à l'italienne"],
  ["p49", "Salle de bain"],
  ["p29", "Salle d'eau"],
  ["p33", "Salle d'eau avec douche"],
  ["p70", "Lavabo"],
  ["p14", "WC séparé"],
  ["p24", "Buanderie"],
  ["p30", "Buanderie — lave-linge"],
  ["p23", "Entrée et escalier"],
  ["p18", "Escalier"],
  ["p32", "Escalier"],
  ["p48", "Escalier"],
  ["p50", "Escalier"],
  ["p01", "Mezzanine"],
];

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState(-1);

  const step = useCallback((d: number) => {
    setLightbox((i) => (i + d + PHOTOS.length) % PHOTOS.length);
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

  return (
    <div className="pt-9 pb-9 border-b border-border">
      <h2 className="text-[21px] font-semibold m-0 mb-5">
        Toutes les photos
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {PHOTOS.map(([id, cap], i) => (
          <figure
            key={id}
            className="m-0 cursor-pointer"
            onClick={() => setLightbox(i)}
          >
            <Image
              src={`/photos/${id}.jpeg`}
              alt={cap}
              width={400}
              height={300}
              className="w-full aspect-[4/3] object-cover rounded-[10px] block"
            />
            <figcaption className="text-[13px] text-subtle mt-1.5">
              {cap}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Gallery lightbox */}
      {lightbox >= 0 && (
        <div
          onClick={() => setLightbox(-1)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-10"
          style={{ background: "rgba(17,17,17,0.94)" }}
        >
          <Image
            src={`/photos/${PHOTOS[lightbox][0]}.jpeg`}
            alt={PHOTOS[lightbox][1]}
            width={1200}
            height={800}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[88%] max-h-[78vh] rounded-lg object-contain"
          />
          <div className="text-white text-sm mt-3.5 text-center">
            {PHOTOS[lightbox][1]} · {lightbox + 1} / {PHOTOS.length}
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="bg-white/[0.14] text-white border-0 rounded-full w-11 h-11 text-lg cursor-pointer"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="bg-white/[0.14] text-white border-0 rounded-full w-11 h-11 text-lg cursor-pointer"
            >
              ›
            </button>
            <button
              onClick={() => setLightbox(-1)}
              className="bg-white/[0.14] text-white border-0 rounded-[22px] h-11 px-[18px] text-sm cursor-pointer"
              style={{ fontFamily: "inherit" }}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
