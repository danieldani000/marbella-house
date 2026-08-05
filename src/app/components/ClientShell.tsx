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

export default function ClientShell() {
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
    <>
      {/* Hero photo grid */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-2xl overflow-hidden">
          <Image
            src="/photos/p04.jpeg"
            alt="Terrasse sur le toit avec salle à manger extérieure"
            width={800}
            height={600}
            onClick={() => setLightbox(0)}
            priority
            className="w-full h-full min-h-[280px] md:min-h-[420px] object-cover block cursor-pointer md:row-span-2"
          />
          <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-2">
            <Image
              src="/photos/p08.jpeg"
              alt="Séjour lumineux"
              width={400}
              height={300}
              onClick={() => setLightbox(0)}
              priority
              className="w-full h-full object-cover block cursor-pointer"
            />
            <Image
              src="/photos/p19.jpeg"
              alt="Vue sur la piscine depuis le balcon"
              width={400}
              height={300}
              onClick={() => setLightbox(0)}
              priority
              className="w-full h-full object-cover block cursor-pointer"
            />
            <Image
              src="/photos/p22.jpeg"
              alt="Chambre"
              width={400}
              height={300}
              onClick={() => setLightbox(0)}
              className="w-full h-full object-cover block cursor-pointer"
            />
            <Image
              src="/photos/p09.jpeg"
              alt="Cuisine équipée"
              width={400}
              height={300}
              onClick={() => setLightbox(0)}
              className="w-full h-full object-cover block cursor-pointer"
            />
          </div>
        </div>
        <button
          onClick={() => setLightbox(0)}
          className="absolute right-4 bottom-4 bg-white border border-text rounded-lg py-2 px-3.5 text-sm font-semibold cursor-pointer hover:bg-bg-hover transition-colors"
          style={{ fontFamily: "inherit" }}
        >
          Afficher les {PHOTOS.length} photos
        </button>
      </div>

      {/* Lightbox overlay */}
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
    </>
  );
}
