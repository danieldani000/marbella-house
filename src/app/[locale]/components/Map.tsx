"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function Map() {
  const t = useTranslations("map");
  const mapRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const popupText = t("popup");

  useEffect(() => {
    if (initialized.current || !mapRef.current) return;
    initialized.current = true;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    link.integrity = "sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H";
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH";
    script.crossOrigin = "anonymous";
    script.onload = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const L = (window as any).L;
      const pos: [number, number] = [36.5047, -4.9855];
      const map = L.map(mapRef.current!, { scrollWheelZoom: false }).setView(pos, 15);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);
      L.circle(pos, {
        radius: 350,
        color: "#d94b5f",
        weight: 2,
        fillColor: "#d94b5f",
        fillOpacity: 0.18,
      }).addTo(map).bindPopup(popupText);
    };
    document.head.appendChild(script);
  }, [popupText]);

  return <div ref={mapRef} className="w-full rounded-2xl" style={{ height: 420 }} />;
}
