"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function NewYearPopup({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const ru = locale === "ru";
  const sk = locale === "sk";

  useEffect(() => {
    const now = new Date();
    const end = new Date("2027-01-08T00:00:00+01:00");
    if (now > end) return;
    if (sessionStorage.getItem("petit-sot-new-year-2027-v5")) return;
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  const close = () => {
    sessionStorage.setItem("petit-sot-new-year-2027-v5", "1");
    setOpen(false);
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ru ? "Поздравление с Новым годом" : sk ? "Novoročné prianie" : "New Year greeting"}
      onClick={close}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background: "rgba(24, 28, 24, 0.55)",
        backdropFilter: "blur(3px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 440,
          width: "100%",
          background: "linear-gradient(160deg, #fbfaf6 0%, #f7f6f2 55%, #efe9dc 100%)",
          color: "#1c211c",
          border: "1px solid #c9a86a", outline: "1px solid rgba(201,168,106,0.45)", outlineOffset: "-10px",
          padding: "48px 42px 38px",
          textAlign: "center",
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
          position: "relative",
        }}
      >
        <button
          onClick={close}
          aria-label={ru ? "Закрыть" : sk ? "Zavrieť" : "Close"}
          style={{
            position: "absolute",
            top: 10,
            right: 14,
            background: "none",
            border: "none",
            fontSize: 22,
            lineHeight: 1,
            cursor: "pointer",
            color: "#1c211c",
            opacity: 0.6,
          }}
        >
          ×
        </button>
        <div style={{ fontSize: 12, letterSpacing: "0.28em", textTransform: "uppercase", color: "#8a6d3b", marginBottom: 18 }}>
          PETIT.SOT STUDIO
        </div>
        <div aria-hidden style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20, color: "#c9a86a" }}><span style={{ height: 1, width: 54, background: "#c9a86a", opacity: 0.7 }} /><span style={{ fontSize: 18, lineHeight: 1 }}>✦</span><span style={{ height: 1, width: 54, background: "#c9a86a", opacity: 0.7 }} /></div>
        <div style={{ fontFamily: "Georgia, 'PT Serif', serif", fontSize: 34, lineHeight: 1.15, marginBottom: 16 }}>
          {ru ? "С Новым 2027 годом!" : sk ? "Šťastný nový rok 2027!" : "Happy New Year 2027!"}
        </div>
        <p style={{ fontSize: 16, lineHeight: 1.55, margin: "0 0 26px", textAlign: "justify", hyphens: "auto" }}>
          {ru
            ? "Спасибо, что вы с нами в этом году. Желаем вам света в окнах, тишины в доме, тепла рядом и времени на то, что по-настоящему важно. Пусть в новом году у вас будет место искусству, красоте и маленьким радостям каждый день. Ваша PETIT.SOT STUDIO."
            : sk
              ? "Ďakujeme, že ste s nami v tomto roku. Prajeme vám svetlo v oknách, ticho v dome, teplo nablízku a čas na to, čo je naozaj dôležité. Nech máte v novom roku miesto pre umenie, krásu a malé radosti každý deň. Vaša PETIT.SOT STUDIO."
              : "Thank you for being with us this year. We wish you light in your windows, quiet in your home, warmth close by, and time for what truly matters. May the new year bring you a place for art, beauty, and small joys every day. Yours, PETIT.SOT STUDIO."}
        </p>
        <button
          onClick={close}
          style={{
            background: "#1e3a2f",
            color: "#f3ead8",
            border: "1px solid #c9a86a", outline: "1px solid rgba(201,168,106,0.45)", outlineOffset: "-10px",
            padding: "12px 28px",
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          {ru ? "Спасибо" : sk ? "Ďakujem" : "Thank you"}
        </button>
      </div>
    </div>
    , document.body
  );
}
