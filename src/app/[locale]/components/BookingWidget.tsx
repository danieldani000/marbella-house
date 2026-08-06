"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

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
  const t = useTranslations("booking");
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
  const nightWord = nights > 1 ? t("night_other") : t("night_one");
  const guestWord = guests > 1 ? t("guest_other") : t("guest_one");

  let msg = t("waMessage");
  if (arrive) msg += `\n${t("waArrival")} : ${fmtDate(arrive)}`;
  if (depart) msg += `\n${t("waDeparture")} : ${fmtDate(depart)}`;
  msg += `\n${t("waGuests")} : ${guests}`;
  if (nights > 0)
    msg += `\n${t("waNights")} ${nights} ${nightWord} × ${PRICE} € = ${total} €`;

  const waNum = PHONE.replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Casa Sirio — Marbella"
  )}&body=${encodeURIComponent(msg)}`;

  return (
    <aside
      id="contact"
      className="sticky top-6 border border-border-mid rounded-[14px] p-6"
      style={{ boxShadow: "0 6px 18px rgba(0,0,0,0.10)" }}
    >
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="text-2xl font-bold">{PRICE} €</span>
        <span className="text-[15px] text-subtle">{t("perNight")}</span>
      </div>
      <div className="text-[13px] text-subtle mb-[18px]">{t("augustRate")}</div>

      <div className="border border-border-dark rounded-[10px] overflow-hidden mb-4">
        <div className="grid grid-cols-2 border-b border-border-dark">
          <label className="p-2.5 px-3 border-r border-border-dark block cursor-pointer">
            <div className="text-[10px] font-bold tracking-[0.4px]">{t("arrival")}</div>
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
            <div className="text-[10px] font-bold tracking-[0.4px]">{t("departure")}</div>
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
            <div className="text-[10px] font-bold tracking-[0.4px]">{t("guests")}</div>
            <div className="text-sm text-text">{guests} {guestWord}</div>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="w-[30px] h-[30px] rounded-full border border-border-dark bg-white text-base cursor-pointer text-subtle leading-none">−</button>
            <button onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))} className="w-[30px] h-[30px] rounded-full border border-border-dark bg-white text-base cursor-pointer text-subtle leading-none">+</button>
          </div>
        </div>
      </div>

      {nights > 0 && (
        <div className="flex justify-between text-[15px] mb-3.5 pb-3.5 border-b border-border">
          <span className="underline text-subtle">{PRICE} € × {nights} {nightWord}</span>
          <span className="font-bold">{total} €</span>
        </div>
      )}

      <a href={waHref} target="_blank" rel="noopener noreferrer" className="block text-center bg-coral text-white no-underline font-bold text-base rounded-[10px] py-3.5 mb-2.5 hover:bg-coral-dark transition-colors">{t("whatsapp")}</a>
      <a href={mailHref} className="block text-center bg-white text-text no-underline font-semibold text-[15px] border border-text rounded-[10px] py-3 hover:bg-bg-hover transition-colors">{t("email")}</a>
      <div className="text-center text-[13px] text-subtle mt-3.5">{t("fastReply")} · {PHONE}</div>
    </aside>
  );
}
