"use client";

import { useState } from "react";

const PRICES: Record<string, number> = {
  Standard: 5000,
  VIP: 10000,
  Prestige: 15000,
};

export default function ReservationButton() {
  const [open, setOpen] = useState(false);
  const [ticket, setTicket] = useState("Standard");
  const [qty, setQty] = useState(1);
  const [payment, setPayment] = useState("Mobile Money");
  const [pickup, setPickup] = useState("reception");
  const [address, setAddress] = useState("");

  const submit = () => {
    const price = PRICES[ticket];
    const total = price * qty;
    const pickupText =
      pickup === "reception"
        ? "Retrait à la réception de l'Hôtel Mavilla"
        : `Livraison à : ${address}`;
    const msg = `Bonjour, je souhaite réserver ${qty} billet(s) ${ticket} (${price} F) pour l'avant-première du 22 décembre. Total : ${total} F. Paiement : ${payment}. ${pickupText}.`;
    const phone = process.env.NEXT_PUBLIC_RESERVATION_WHATSAPP || "2290164458812";
    window.open(
      `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpen(false);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[80] bg-black/30"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed inset-x-0 bottom-0 z-[90] mx-auto w-full max-w-md transform transition-transform duration-300 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="rounded-t-2xl bg-[#1a1a1a] p-5 text-[#f4f1ea] shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Réservation</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xl leading-none text-[#f4f1ea]/70 hover:text-[#f4f1ea]"
              aria-label="Fermer"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                Type de billet
              </label>
              <select
                value={ticket}
                onChange={(e) => setTicket(e.target.value)}
                className="w-full rounded-lg bg-black/40 p-2"
              >
                <option value="Standard">Standard — 5 000 F</option>
                <option value="VIP">VIP — 10 000 F</option>
                <option value="Prestige">Prestige — 15 000 F</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs uppercase tracking-wide text-[#f4f1ea]/70">
                Nombre de billets
              </label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg bg-black/40 p-2"
              />
            </div>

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

            <button
              type="button"
              onClick={submit}
              className="w-full rounded-lg bg-[#e8d5a3] py-3 font-semibold text-black"
            >
              Envoyer sur WhatsApp
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-[85] rounded-full bg-[#e8d5a3] px-5 py-3 font-semibold text-black shadow-lg transition hover:scale-105"
      >
        Réserver
      </button>
    </>
  );
}
