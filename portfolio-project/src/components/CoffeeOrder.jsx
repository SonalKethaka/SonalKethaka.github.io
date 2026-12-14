"use client";

import { useState } from "react";

// A small model of the ordering rules, with made-up prices. Not client code.
const DRINKS = [
  { id: "flat-white", name: "Flat white", price: 950 },
  { id: "iced-latte", name: "Iced latte", price: 1100 },
];
const BRANCHES = [
  { id: "town", name: "Town", extras: { shot: 200, oat: 150 } },
  { id: "airport", name: "Airport", extras: { shot: 320, oat: 240 } },
];
const EXTRAS = [
  { id: "shot", name: "Extra shot" },
  { id: "oat", name: "Oat milk" },
];
const VOUCHER = 1500;
const STAMPS_NEEDED = 6;

const money = (value) => `${value < 0 ? "-" : ""}LKR ${Math.abs(value).toLocaleString("en-US")}`;

export default function CoffeeOrder() {
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [drink, setDrink] = useState(DRINKS[0]);
  const [extras, setExtras] = useState(["shot"]);
  const [voucher, setVoucher] = useState(true);
  const [stamps, setStamps] = useState(4);
  const [fixed, setFixed] = useState(true);
  const [useReward, setUseReward] = useState(false);
  const [note, setNote] = useState("");

  const cardFull = stamps === STAMPS_NEEDED;
  const rewardApplied = cardFull && useReward;

  const lines = [
    { label: drink.name, value: drink.price },
    ...EXTRAS.filter((extra) => extras.includes(extra.id)).map((extra) => ({
      label: extra.name,
      value: branch.extras[extra.id],
    })),
  ];
  if (rewardApplied) lines.push({ label: "Full stamp card", value: -drink.price });
  const beforeVoucher = lines.reduce((sum, line) => sum + line.value, 0);
  if (voucher) {
    const discount = fixed ? Math.min(VOUCHER, beforeVoucher) : VOUCHER;
    if (discount > 0) lines.push({ label: `Voucher, ${money(VOUCHER)} off`, value: -discount });
  }
  const total = lines.reduce((sum, line) => sum + line.value, 0);

  const toggleExtra = (id) =>
    setExtras((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  const placeOrder = () => {
    if (rewardApplied) {
      setStamps(0);
      setUseReward(false);
      setNote("Free drink used. A new card has started.");
      return;
    }
    if (cardFull) {
      setNote("Ordered. The full card is still waiting to be used.");
      return;
    }
    const next = stamps + 1;
    if (next < STAMPS_NEEDED) {
      setStamps(next);
      setNote(`Ordered. ${STAMPS_NEEDED - next} more for a free drink.`);
    } else if (fixed) {
      setStamps(next);
      setNote("Card full. The free drink is kept until you use it.");
    } else {
      setStamps(0);
      setNote("The card filled up and reset. The free drink is gone.");
    }
  };

  const switchRules = (event) => {
    setFixed(event.target.checked);
    setNote("");
  };

  return (
    <div className="order panel">
      <div className="order-controls">
        <Choice legend="Branch" name="branch" options={BRANCHES} value={branch} onChange={setBranch} />
        <Choice legend="Drink" name="drink" options={DRINKS} value={drink} onChange={setDrink} />
        <fieldset>
          <legend>Extras</legend>
          <div className="options">
            {EXTRAS.map((extra) => (
              <label key={extra.id} className="option">
                <input type="checkbox" checked={extras.includes(extra.id)} onChange={() => toggleExtra(extra.id)} />
                <span>{extra.name}</span>
              </label>
            ))}
            <label className="option">
              <input type="checkbox" checked={voucher} onChange={() => setVoucher(!voucher)} />
              <span>Voucher</span>
            </label>
          </div>
        </fieldset>
        <label className="switch">
          <input type="checkbox" role="switch" checked={fixed} onChange={switchRules} />
          <span className="track" aria-hidden="true" />
          <span>{fixed ? "With my fixes" : "Before my fixes"}</span>
        </label>
      </div>

      <div className="receipt">
        <ul>
          {lines.map((line) => (
            <li key={line.label}>
              <span>{line.label}</span>
              <span>{money(line.value)}</span>
            </li>
          ))}
        </ul>
        <p className={total < 0 ? "total wrong" : "total"} aria-live="polite">
          <span>Total</span>
          <strong>{money(total)}</strong>
        </p>
        {total < 0 && <p className="warning">The shop now owes the customer money.</p>}

        <div className="stamps" role="img" aria-label={`${stamps} of ${STAMPS_NEEDED} stamps`}>
          {Array.from({ length: STAMPS_NEEDED }, (_, i) => (
            <span key={i} className={i < stamps ? "stamp on" : "stamp"} />
          ))}
        </div>
        {cardFull && (
          <label className="reward">
            <input type="checkbox" checked={useReward} onChange={() => setUseReward(!useReward)} />
            Use the free drink on this order
          </label>
        )}
        <button type="button" className="button" onClick={placeOrder}>Place order</button>
        <p className="note" role="status">{note || "Each order adds a stamp. Prices are made up."}</p>
      </div>
    </div>
  );
}

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="options">
        {options.map((option) => (
          <label key={option.id} className="option">
            <input type="radio" name={name} checked={value.id === option.id} onChange={() => onChange(option)} />
            <span>{option.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
