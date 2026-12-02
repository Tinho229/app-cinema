"use client";

import { useEffect, useState } from "react";

const PRICES: Record<string, number> = {
  Standard: 5000,
  VIP: 10000,
  Prestige: 15000,
};

const TYPES = ["Standard", "VIP", "Prestige"];

export default function ReservationButton() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [section, setSection] = useState<{ inShowcase: boolean; inFooter: boolean }>({
    inShowcase: false,
    inFooter: false,
  });

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener("intro:done", show);
    if ((window as { __introDone?: boolean }).__introDone) setVisible(true);
    const onSection = (e: Event) => {
      const detail = (e as CustomEvent<{ inShowcase: boolean; inFooter: boolean }>).detail;
      if (detail) setSection(detail);
    };
    window.addEventListener("section:change", onSection);
    return () => {
      window.removeEventListener("intro:done", show);
      window.removeEventListener("section:change", onSection);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    let timer = 0;
    const toCompact = () => {
      setCompact(true);
      timer = window.setTimeout(toFull, 3000);
    };
    const toFull = () => {
      setCompact(false);
      timer = window.setTimeout(toCompact, 3000);
    };
    timer = window.setTimeout(toCompact, 5000);
    return () => window.clearTimeout(timer);
  }, [visible]);
  const [step, setStep] = useState(1);
  const [qtys, setQtys] = useState<Record<string, number>>({
    Standard: 0,
    VIP: 0,
    Prestige: 0,
  });
  const [payment, setPayment] = useState("Mobile Money");
  const [pickup, setPickup] = useState("reception");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");

  const reset = () => {
    setStep(1);
    setQtys({ Standard: 0, VIP: 0, Prestige: 0 });
    setPayment("Mobile Money");
    setPickup("reception");
    setAddress("");
    setName("");
  };

  const total = TYPES.reduce((s, t) => s + PRICES[t] * (qtys[t] || 0), 0);
  const hasTickets = TYPES.some((t) => (qtys[t] || 0) > 0);

  const submit = () => {
    const parts = TYPES.filter((t) => (qtys[t] || 0) > 0).map(
      (t) => `${qtys[t]} tickets ${t} à ${PRICES[t]} F`
    );
    const ticketsText =
      parts.length > 1
        ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1]
        : parts[0];
    const pickupText =
      pickup === "reception"
        ? "récupérerai mes tickets à la réception de l'Hôtel Mavilla"
        : `me faire livrer à ${address}`;
    const msg = `Bonjour, je souhaite réserver ${ticketsText}, soit un montant total de ${total} F CFA. Je procéderai au paiement par ${payment} et ${pickupText}. La réservation est au nom de ${name}`;
    const phone = process.env.NEXT_PUBLIC_RESERVATION_WHATSAPP || "2290147244056";
    window.open(
      `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpen(false);
    reset();
  };

  if (!visible) return null;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md"
          onClick={() => {
            setOpen(false);
            reset();
          }}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed z-[80] transform transition-all duration-300 max-md:inset-x-0 max-md:bottom-0 max-md:mx-auto max-md:w-full max-md:max-w-md md:left-8 md:right-4 md:top-5 md:bottom-24 md:flex md:items-center md:justify-between md:gap-12 ${
          open
            ? "translate-y-0 md:opacity-100"
            : "translate-y-full md:-translate-y-3 md:opacity-0 md:pointer-events-none"
        }`}
      >
        <div className="hidden md:flex md:max-w-2xl md:flex-1 md:flex-col md:justify-center md:gap-5 md:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e8d5a3]">
            Avant-première exclusive · 22 Décembre 2026
          </span>
          <h2 className="tx-display text-4xl leading-[1.08] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.9)] lg:text-5xl xl:text-6xl">
            FÈMI — Réservez votre place
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/90 lg:text-lg">
            Vivez l&apos;avant-première à l&apos;Hôtel Mavilla, Cotonou, dès 19H. Sélectionnez vos billets et confirmez votre réservation directement sur WhatsApp.
          </p>
          <div className="mt-1 flex flex-wrap gap-3 text-sm text-white/90">
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5">
              Standard · 5 000 F
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5">
              VIP · 10 000 F
            </span>
            <span className="rounded-full border border-[#e8d5a3]/50 bg-[#e8d5a3]/10 px-4 py-1.5 text-[#fff3cc]">
              Prestige · 15 000 F
            </span>
          </div>
        </div>

        <div className="max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl bg-[#1a1a1a] p-5 text-[#f4f1ea] shadow-2xl md:max-h-none md:w-[420px] md:shrink-0 md:overflow-visible md:rounded-2xl md:border md:border-white/10 md:p-4">
          <div className="mb-4 flex items-center justify-between md:mb-2.5">
            <h3 className="text-lg font-semibold">Réservation — Étape {step}/2</h3>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                reset();
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg font-bold text-[#f4f1ea] hover:bg-white/20"
              aria-label="Fermer"
            >
              ×
            </button>
          </div>

          <fieldset
            disabled={step !== 1}
            className={
              step === 1
                ? "block space-y-4 md:space-y-2.5"
                : "hidden space-y-4 md:block md:space-y-2.5 md:opacity-50 md:pointer-events-none md:select-none"
            }
          >
            {TYPES.map((t) => (
              <div key={t} className="flex items-center justify-between gap-3">
                <span className="w-40 text-sm">{t} — {PRICES[t]} F</span>
                <input
                  type="number"
                  min={0}
                  value={qtys[t]}
                  onChange={(e) =>
                    setQtys((prev) => ({
                      ...prev,
                      [t]: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-16 rounded-lg bg-black/40 p-2 md:py-1.5"
                />
              </div>
            ))}

            {hasTickets && (
              <p className="text-right font-semibold">Total : {total} F</p>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!hasTickets}
              className="w-full rounded-lg bg-[#e8d5a3] py-3 font-semibold text-black disabled:opacity-40 md:py-2.5"
            >
              Suivant
            </button>
          </fieldset>

          <fieldset
            disabled={step !== 2}
            aria-disabled={step !== 2}
            className={
              step === 2
                ? "block space-y-4 md:mt-3 md:space-y-2.5 md:border-t md:border-white/15 md:pt-3"
                : "hidden space-y-4 md:block md:mt-3 md:space-y-2.5 md:border-t md:border-white/15 md:pt-3 md:opacity-45 md:pointer-events-none md:select-none"
            }
          >
            <div>
              <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                Mode de paiement
              </label>
              <div className="flex gap-3">
                {["Mobile Money", "Espèces"].map((m) => (
                  <label key={m} className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="payment"
                      value={m}
                      checked={payment === m}
                      onChange={() => setPayment(m)}
                    />
                    {m}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                Mode de retrait
              </label>
              <div className="space-y-2 md:space-y-1">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="pickup"
                    value="reception"
                    checked={pickup === "reception"}
                    onChange={() => setPickup("reception")}
                  />
                  À la réception de l'Hôtel Mavilla
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="pickup"
                    value="delivery"
                    checked={pickup === "delivery"}
                    onChange={() => setPickup("delivery")}
                  />
                  Livraison
                </label>
              </div>
              {pickup === "delivery" && (
                <input
                  type="text"
                  placeholder="Adresse de livraison"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-2 w-full rounded-lg bg-black/40 p-2 md:py-1.5"
                />
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg bg-black/40 p-2 md:py-1.5"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/2 rounded-lg border border-[#f4f1ea]/30 py-3 md:py-2.5"
              >
                Retour
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={!name.trim() || (pickup === "delivery" && !address.trim())}
                className="w-1/2 rounded-lg bg-[#e8d5a3] py-3 font-semibold text-black disabled:opacity-40 md:py-2.5"
              >
                Envoyer sur WhatsApp
              </button>
            </div>
          </fieldset>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (open) {
            setOpen(false);
            reset();
          } else {
            setOpen(true);
          }
        }}
        aria-label="Réserver via WhatsApp"
        className={`fixed right-2 md:right-4 z-[85] items-center justify-center overflow-hidden rounded-full bg-[#e8d5a3] text-sm md:text-base font-semibold text-black shadow-lg transition-[width,bottom,transform] duration-700 ease-in-out will-change-[width,bottom,transform] hover:scale-105 ${
          section.inFooter
            ? "bottom-2 md:bottom-2"
            : section.inShowcase
              ? "bottom-4 md:bottom-6"
              : "bottom-3 md:bottom-6"
        } ${
          open ? "hidden md:flex" : "flex"
        } h-10 md:h-12 ${compact ? "w-10 md:w-12" : "w-[96px] md:w-[120px]"}`}
      >
          <span
            className={`whitespace-nowrap transition-all duration-500 ${
              compact ? "w-0 scale-75 opacity-0" : "w-auto scale-100 opacity-100"
            }`}
          >
            Réserver
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={`shrink-0 transition-all duration-500 ${
              compact ? "h-6 w-6 scale-100 opacity-100" : "h-0 w-0 scale-50 opacity-0"
            }`}
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m5.81 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .9 2.14.07.15.12.32.02.51-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.94.29.15.48.22.55.34.07.12.07.7-.17 1.38" />
          </svg>
        </button>
    </>
  );
}
