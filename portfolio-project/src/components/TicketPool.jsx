"use client";

import { useEffect, useReducer, useRef, useState } from "react";

const CAPACITY = 12;
const TOTAL = 60;
const TICK_MS = 650;

const fresh = (vendors, buyers) => ({
  unreleased: TOTAL,
  pool: 0,
  sold: 0,
  vendors: Array(vendors).fill("ready"),
  buyers: Array(buyers).fill("ready"),
  turn: 0,
});

// One tick: every vendor and buyer gets one turn at the pool, strictly one after
// another, which is what `synchronized` guarantees in the Java version.
function step(state) {
  let { unreleased, pool, sold } = state;
  const vendors = [...state.vendors];
  const buyers = [...state.buyers];
  const people = [
    ...vendors.map((_, i) => ["vendor", i]),
    ...buyers.map((_, i) => ["buyer", i]),
  ];
  // Rotate who goes first so nobody is starved.
  const start = state.turn % people.length;
  for (const [kind, i] of [...people.slice(start), ...people.slice(0, start)]) {
    if (kind === "vendor") {
      const amount = Math.min(2, CAPACITY - pool, unreleased);
      unreleased -= amount;
      pool += amount;
      vendors[i] = amount > 0 ? "adding" : unreleased === 0 ? "done" : "waiting";
    } else if (pool > 0) {
      pool -= 1;
      sold += 1;
      buyers[i] = "buying";
    } else {
      buyers[i] = unreleased === 0 ? "done" : "waiting";
    }
  }
  return { unreleased, pool, sold, vendors, buyers, turn: state.turn + 1 };
}

const resize = (list, size) => Array.from({ length: size }, (_, i) => list[i] ?? "ready");

function reducer(state, action) {
  switch (action.type) {
    case "step":
      return step(state);
    case "vendors":
      return { ...state, vendors: resize(state.vendors, action.value) };
    case "buyers":
      return { ...state, buyers: resize(state.buyers, action.value) };
    case "reset":
      return fresh(state.vendors.length, state.buyers.length);
    default:
      return state;
  }
}

const LABELS = { ready: "Ready", adding: "Adding", buying: "Buying", waiting: "Waiting", done: "Finished" };

export default function TicketPool() {
  const [state, dispatch] = useReducer(reducer, null, () => fresh(2, 5));
  const [running, setRunning] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef(null);
  const greeted = useRef(false);
  const finished = state.sold === TOTAL;

  // Start once when the demo is well in view, and pause while it is out of view.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.intersectionRatio >= 0.6 && !greeted.current) {
        greeted.current = true;
        if (!still) setRunning(true);
      }
    }, { threshold: [0, 0.6] });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !visible || finished) return;
    const timer = setInterval(() => dispatch({ type: "step" }), TICK_MS);
    return () => clearInterval(timer);
  }, [running, visible, finished]);

  const toggle = () => {
    greeted.current = true;
    if (finished) dispatch({ type: "reset" });
    setRunning(finished || !running);
  };

  let button = running ? "Pause" : state.turn > 0 ? "Continue" : "Start selling";
  if (finished) button = "Sell again";

  return (
    <div className="pool panel" ref={ref}>
      <Crowd title="Vendors" people={state.vendors} min={1} max={4} onChange={(value) => dispatch({ type: "vendors", value })} />

      <div className="pool-middle">
        <div className="slots" role="img" aria-label={`${state.pool} of ${CAPACITY} places in the pool are filled`}>
          {Array.from({ length: CAPACITY }, (_, i) => (
            <span key={i} className={i < state.pool ? "slot on" : "slot"} />
          ))}
        </div>
        <dl className="counts">
          <div><dt>Not released</dt><dd>{state.unreleased}</dd></div>
          <div><dt>In the pool</dt><dd>{state.pool}</dd></div>
          <div><dt>Sold</dt><dd>{state.sold}</dd></div>
        </dl>
        <p className="sum">
          {finished
            ? `All ${TOTAL} tickets sold, none of them twice.`
            : `These always add up to ${TOTAL}. Add buyers until they have to wait.`}
        </p>
        <button type="button" className="button" onClick={toggle}>{button}</button>
      </div>

      <Crowd title="Buyers" people={state.buyers} min={1} max={8} onChange={(value) => dispatch({ type: "buyers", value })} />
    </div>
  );
}

function Crowd({ title, people, min, max, onChange }) {
  const one = title.slice(0, -1).toLowerCase();
  return (
    <div className="crowd">
      <div className="crowd-head">
        <h4>{title}</h4>
        <div className="stepper">
          <button type="button" disabled={people.length <= min} onClick={() => onChange(people.length - 1)} aria-label={`Remove a ${one}`}>&minus;</button>
          <span>{people.length}</span>
          <button type="button" disabled={people.length >= max} onClick={() => onChange(people.length + 1)} aria-label={`Add a ${one}`}>+</button>
        </div>
      </div>
      <ul>
        {people.map((status, i) => (
          <li key={i} data-status={status}>{LABELS[status]}</li>
        ))}
      </ul>
    </div>
  );
}
