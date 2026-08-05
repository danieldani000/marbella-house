"use client";

import { useState } from "react";

const PHONE = "+34 610 386 213";
const EMAIL = "info@banus-media.com";
const PRICE = 350;
const MAX_GUESTS = 5;

function fmtDate(d: string) {
  if (!d) return "";
  const [y, m, j] = d.split("-");
  return `${j}/${m}/${y}`;
}

export default function BookingWidget() {
  const [arrive, setArrive] = useState("");
  const [depart, setDepart] = useState("");
  const [guests, setGuests] = useState(2);

  const today = new Date().toISOString().slice(0, 10);
  const departMin = arrive || today;

  const nights =
    arrive && depart
      ? Math.max(
          0,
          Math.round(
            (new Date(depart).getTime() - new Date(arrive).getTime()) / 86400000
          )
        )
      : 0;

  const total = (nights * PRICE).toLocaleString("fr-FR");

  let msg = `Bonjour, je souhaite réserver la maison à Nueva Andalucía, Marbella.`;
  if (arrive) msg += `\nArrivée : ${fmtDate(arrive)}`;
  if (depart) msg += `\nDépart : ${fmtDate(depart)}`;
  msg += `\nVoyageurs : ${guests}`;
  if (nights > 0)
    msg += `\nSoit ${nights} ${nights > 1 ? "nuits" : "nuit"} × ${PRICE} € = ${total} €`;

  const waNum = PHONE.replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Location Casa Sirio — Marbella"
  )}&body=${encodeURIComponent(msg)}`;

  return (
    <aside
      id="contact"
      className="sticky top-6 border border-border-mid rounded-[14px] p-6"
      style={{ boxShadow: "0 6px 18px rgba(0,0,0,0.10)" }}
    >
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="text-2xl font-bold">{PRICE} €</span>
        <span className="text-[15px] text-subtle">/ nuit</span>
      </div>
      <div className="text-[13px] text-subtle mb-[18px]">
        Tarif du mois d&apos;août
      </div>

      <div className="border border-border-dark rounded-[10px] overflow-hidden mb-4">
        <div className="grid grid-cols-2 border-b border-border-dark">
          <label className="p-2.5 px-3 border-r border-border-dark block cursor-pointer">
            <div className="text-[10px] font-bold tracking-[0.4px]">ARRIVÉE</div>
            <input
              type="date"
              value={arrive}
              onChange={(e) => setArrive(e.target.value)}
              min={today}
              className="border-0 p-0 mt-0.5 text-sm text-text w-full bg-transparent outline-none"
              style={{ fontFamily: "inherit" }}
            />
          </label>
          <label className="p-2.5 px-3 block cursor-pointer">
            <div className="text-[10px] font-bold tracking-[0.4px]">DÉPART</div>
            <input
              type="date"
              value={depart}
              onChange={(e) => setDepart(e.target.value)}
              min={departMin}
              className="border-0 p-0 mt-0.5 text-sm text-text w-full bg-transparent outline-none"
              style={{ fontFamily: "inherit" }}
            />
          </label>
        </div>
        <div className="p-2.5 px-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.4px]">
              VOYAGEURS
            </div>
            <div className="text-sm text-text">
              {guests} {guests > 1 ? "voyageurs" : "voyageur"}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="w-[30px] h-[30px] rounded-full border border-border-dark bg-white text-base cursor-pointer text-subtle leading-none"
            >
              −
            </button>
            <button
              onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
              className="w-[30px] h-[30px] rounded-full border border-border-dark bg-white text-base cursor-pointer text-subtle leading-none"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {nights > 0 && (
        <div className="flex justify-between text-[15px] mb-3.5 pb-3.5 border-b border-border">
          <span className="underline text-subtle">
            {PRICE} € × {nights} {nights > 1 ? "nuits" : "nuit"}
          </span>
          <span className="font-bold">{total} €</span>
        </div>
      )}

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center bg-coral text-white no-underline font-bold text-base rounded-[10px] py-3.5 mb-2.5 hover:bg-coral-dark transition-colors"
      >
        Réserver par WhatsApp
      </a>
      <a
        href={mailHref}
        className="block text-center bg-white text-text no-underline font-semibold text-[15px] border border-text rounded-[10px] py-3 hover:bg-bg-hover transition-colors"
      >
        Envoyer un e-mail
      </a>
      <div className="text-center text-[13px] text-subtle mt-3.5">
        Réponse rapide · {PHONE}
      </div>
    </aside>
  );
}
