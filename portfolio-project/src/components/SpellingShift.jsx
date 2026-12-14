"use client";

import { useState } from "react";

const FORMS = [
  { id: "script", label: "Sinhala script", text: "අද වැඩ ඉවරයි" },
  { id: "latin", label: "English letters", text: "ada wada iwarai" },
  { id: "other", label: "Another spelling", text: "ada weda ivrai" },
  { id: "mixed", label: "Both at once", text: "අද wada ඉවරයි" },
];

// Splits by visible letter, so a Sinhala vowel sign stays with its consonant.
const letters = (text) =>
  typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter("si", { granularity: "grapheme" }).segment(text), (part) => part.segment)
    : text.match(/\P{M}\p{M}*/gu);

// How many words are still written exactly as they were in Sinhala script.
const original = FORMS[0].text.split(" ");
const unchanged = (text) => text.split(" ").filter((word, i) => word === original[i]).length;

export default function SpellingShift() {
  const [form, setForm] = useState(FORMS[0]);
  const kept = unchanged(form.text);

  return (
    <div className="shift panel">
      <p className="shift-text" lang={form.id === "latin" || form.id === "other" ? "si-Latn" : "si"}>
        <span className="sr">{form.text}</span>
        <span aria-hidden="true" key={form.id}>
          {letters(form.text).map((letter, i) => (
            <span key={i} className="letter" style={{ "--i": i }}>{letter === " " ? " " : letter}</span>
          ))}
        </span>
      </p>
      <p className="shift-note" role="status">
        Work is done for today.{" "}
        {form === FORMS[0]
          ? "This is the form detectors are usually trained on."
          : `Same meaning, but ${kept === 0 ? "none" : `only ${kept}`} of the 3 words look the same to a model.`}
      </p>
      <fieldset>
        <legend>Write it in</legend>
        <div className="options">
          {FORMS.map((item) => (
            <label key={item.id} className="option">
              <input type="radio" name="form" checked={form === item} onChange={() => setForm(item)} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
