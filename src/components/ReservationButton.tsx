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

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener("intro:done", show);
    if ((window as any).__introDone) setVisible(true);
    return () => window.removeEventListener("intro:done", show);
  }, []);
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
    const phone = process.env.NEXT_PUBLIC_RESERVATION_WHATSAPP || "2290164458812";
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
          className="fixed inset-0 z-[70] bg-black/30"
          onClick={() => {
            setOpen(false);
            reset();
          }}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed inset-x-0 bottom-0 z-[80] mx-auto w-full max-w-md transform transition-transform duration-300 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="rounded-t-2xl bg-[#1a1a1a] p-5 text-[#f4f1ea] shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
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

          {step === 1 && (
            <div className="space-y-4">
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
                    className="w-16 rounded-lg bg-black/40 p-2"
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
                className="w-full rounded-lg bg-[#e8d5a3] py-3 font-semibold text-black disabled:opacity-40"
              >
                Suivant
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                  Mode de paiement
                </label>
                <div className="flex gap-3">
                  {["Mobile Money", "Espèces"].map((m) => (
                    <label key={m} className="flex items-center gap-2">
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
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="pickup"
                      value="reception"
                      checked={pickup === "reception"}
                      onChange={() => setPickup("reception")}
                    />
                    À la réception de l'Hôtel Mavilla
                  </label>
                  <label className="flex items-center gap-2">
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
                    className="mt-2 w-full rounded-lg bg-black/40 p-2"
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
                  className="w-full rounded-lg bg-black/40 p-2"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/2 rounded-lg border border-[#f4f1ea]/30 py-3"
                >
                  Retour
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={!name.trim() || (pickup === "delivery" && !address.trim())}
                  className="w-1/2 rounded-lg bg-[#e8d5a3] py-3 font-semibold text-black disabled:opacity-40"
                >
                  Envoyer sur WhatsApp
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-2 right-4 z-[85] rounded-full bg-[#e8d5a3] px-5 py-3 font-semibold text-black shadow-lg transition hover:scale-105"
        >
          Réserver
        </button>
      )}
    </>
  );
}
