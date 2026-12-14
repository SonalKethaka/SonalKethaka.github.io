"use client";

import { useEffect, useState } from "react";

const COLOMBO = 5.5;
const DAY_START = 9;
const DAY_LENGTH = 9;
const STEP = 0.25;

const CITIES = [
  ["Europe/London", "London"],
  ["Europe/Berlin", "Berlin"],
  ["Asia/Dubai", "Dubai"],
  ["Asia/Singapore", "Singapore"],
  ["Australia/Sydney", "Sydney"],
  ["America/New_York", "New York"],
  ["America/Los_Angeles", "San Francisco"],
];

const wrap = (hour) => ((hour % 24) + 24) % 24;

function offsetOf(zone) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
    .formatToParts(new Date())
    .find(({ type }) => type === "timeZoneName").value;
  const match = part.match(/([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  const hours = Number(match[2]) + Number(match[3]) / 60;
  return match[1] === "-" ? -hours : hours;
}

const clock = (hour) => {
  const value = wrap(hour);
  const minutes = Math.round((value % 1) * 60);
  return `${String(Math.floor(value)).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// A working day drawn on a 24-hour line. It splits in two when it crosses midnight.
function segments(start) {
  const from = wrap(start);
  const end = from + DAY_LENGTH;
  return end <= 24 ? [[from, end]] : [[from, 24], [0, end - 24]];
}

function overlapHours(a, b) {
  let total = 0;
  for (let t = 0; t < 24; t += STEP) {
    if (wrap(t - a) < DAY_LENGTH && wrap(t - b) < DAY_LENGTH) total += STEP;
  }
  return total;
}

// The start time closest to 09:00 that still shares a useful part of the day.
function suggestedStart(zone) {
  const difference = COLOMBO - offsetOf(zone);
  const shared = (start) => overlapHours(DAY_START, start - difference);
  const starts = Array.from({ length: 31 }, (_, i) => 5 + i / 2)
    .sort((a, b) => Math.abs(a - 9) - Math.abs(b - 9));
  return starts.find((start) => shared(start) >= 4) ?? 9;
}

export default function TimeOverlap() {
  const [cities, setCities] = useState(CITIES);
  const [zone, setZone] = useState(null);
  const [myStart, setMyStart] = useState(9);

  // The visitor's zone and today's offsets only exist in the browser.
  useEffect(() => {
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const known = CITIES.some(([id]) => id === local);
    const isColombo = local === "Asia/Colombo";
    if (local && !known && !isColombo) {
      setCities([[local, `Your time zone, ${local.split("/").pop().replaceAll("_", " ")}`], ...CITIES]);
    }
    const initial = local && !isColombo ? local : "Europe/London";
    setZone(initial);
    setMyStart(suggestedStart(initial));
  }, []);

  const offset = zone ? offsetOf(zone) : 0;
  const difference = COLOMBO - offset;
  const mineInTheirs = myStart - difference;
  const shared = overlapHours(DAY_START, mineInTheirs);

  const rows = [
    { label: "Your day", start: DAY_START, className: "yours" },
    { label: "My day", start: mineInTheirs, className: "mine" },
  ];

  return (
    <div className="overlap">
      <div className="overlap-controls">
        <div className="field">
          <label htmlFor="zone">You work in</label>
          <select id="zone" value={zone ?? "Europe/London"} onChange={(event) => {
              setZone(event.target.value);
              setMyStart(suggestedStart(event.target.value));
            }}>
            {cities.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="start">If I start at {clock(myStart)} in Sri Lanka</label>
          <input
            id="start" type="range" min="5" max="20" step="0.5" value={myStart}
            aria-valuetext={clock(myStart)} onChange={(event) => setMyStart(Number(event.target.value))}
          />
        </div>
      </div>

      <p className="shared" role="status">
        <strong>{shared}</strong> shared {shared === 1 ? "hour" : "hours"}
      </p>

      <div className="day" aria-hidden="true">
        {rows.map((row) => (
          <div className="day-row" key={row.label}>
            <span>{row.label}</span>
            <div className={`line ${row.className}`}>
              {segments(row.start).map(([from, to]) => (
                <i key={from} style={{ left: `${(from / 24) * 100}%`, width: `${((to - from) / 24) * 100}%` }} />
              ))}
            </div>
          </div>
        ))}
        <div className="day-row hours">
          <span />
          <div>{[0, 6, 12, 18, 24].map((hour) => <span key={hour}>{String(hour).padStart(2, "0")}:00</span>)}</div>
        </div>
      </div>
      <p className="small">
        Shown in your local time, for two nine-hour days. Yours runs 09:00 to 18:00, mine {clock(mineInTheirs)} to{" "}
        {clock(mineInTheirs + DAY_LENGTH)}.
      </p>
    </div>
  );
}
