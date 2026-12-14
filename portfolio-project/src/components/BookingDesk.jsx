"use client";

import { useState } from "react";

// A small model of the booking rules with made-up sessions. Not client code.
const NOW = 14.5;
const HOUR = 1;
const CANCEL_LIMIT = 2;
const PACKAGES = ["Group", "Ladies-only", "Private"];
const SESSIONS = [
  { id: 1, start: 16, kind: "Group", booked: 3, places: 5 },
  { id: 2, start: 16.5, kind: "Group", booked: 1, places: 4 },
  { id: 3, start: 17.5, kind: "Ladies-only", booked: 2, places: 5 },
  { id: 4, start: 18, kind: "Private", booked: 1, places: 2 },
  { id: 5, start: 19, kind: "Group", booked: 5, places: 5 },
];
const SESSIONS_LEFT = 2;

const clock = (hour) => `${Math.floor(hour)}:${hour % 1 ? "30" : "00"}`;

// The checks run in the same order as the real service and stop at the first failure.
function refusal(session, mine, pack) {
  const clash = mine.find((other) => Math.abs(other.start - session.start) < HOUR);
  if (clash) return `Refused. It overlaps your ${clock(clash.start)} session.`;
  if (mine.length === SESSIONS_LEFT) return "Refused. No sessions left in your package.";
  if (session.kind !== pack) {
    return session.kind === "Group"
      ? `Refused. A ${pack.toLowerCase()} package can't book a group session.`
      : `Refused. This one is for ${session.kind.toLowerCase()} packages.`;
  }
  return null;
}

export default function BookingDesk() {
  const [pack, setPack] = useState("Group");
  const [booked, setBooked] = useState([]);
  const [wished, setWished] = useState([]);
  const [answer, setAnswer] = useState({ text: "It is 14:30. Book two sessions, then try to break a rule.", session: null });

  const mine = SESSIONS.filter((session) => booked.includes(session.id));
  const left = SESSIONS_LEFT - mine.length;

  const say = (text, session, refused = false) =>
    setAnswer((last) => ({ text, session, refused, count: (last.count ?? 0) + 1 }));

  const changePackage = (next) => {
    setPack(next);
    setBooked([]);
    setWished([]);
    say(`New ${next.toLowerCase()} package, ${SESSIONS_LEFT} sessions.`, null);
  };

  const press = (session) => {
    if (booked.includes(session.id)) {
      if (session.start - NOW < CANCEL_LIMIT) {
        say(`Refused. ${clock(session.start)} is less than two hours away, so it can't be cancelled.`, session.id, true);
      } else {
        setBooked(booked.filter((id) => id !== session.id));
        say("Cancelled. The session is back in your package.", session.id);
      }
      return;
    }
    const reason = refusal(session, mine, pack);
    if (reason) {
      say(reason, session.id, true);
    } else if (session.booked === session.places) {
      setWished([...wished, session.id]);
      say("The coach is full. You are on the wishlist and will hear when a place opens.", session.id);
    } else {
      setBooked([...booked, session.id]);
      say(`Booked for ${clock(session.start)}.`, session.id);
    }
  };

  return (
    <div className="desk panel">
      <div className="desk-head">
        <fieldset>
          <legend>Your package</legend>
          <div className="options">
            {PACKAGES.map((name) => (
              <label key={name} className="option">
                <input type="radio" name="package" checked={pack === name} onChange={() => changePackage(name)} />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="left"><strong key={left}>{left}</strong> {left === 1 ? "session" : "sessions"} left</p>
      </div>

      <ul className="sessions">
        {SESSIONS.map((session) => {
          const isMine = booked.includes(session.id);
          const isWished = wished.includes(session.id);
          const taken = session.booked + (isMine ? 1 : 0);
          const refused = answer.refused && answer.session === session.id;
          let action = session.booked === session.places ? "Join wishlist" : "Book";
          if (isMine) action = "Cancel";
          if (isWished) action = "On wishlist";
          return (
            <li key={session.id} className={isMine ? "mine" : undefined}>
              {/* A new key replays the shake each time a booking is refused. */}
              <div className={refused ? "session refused" : "session"} key={refused ? answer.count : "still"}>
                <span className="session-time">{clock(session.start)}</span>
                <span>{session.kind}</span>
                <span className="places" role="img" aria-label={`${taken} of ${session.places} places taken`}>
                  {Array.from({ length: session.places }, (_, i) => (
                    <i key={i} className={i < session.booked ? "taken" : i < taken ? "me" : undefined} />
                  ))}
                </span>
              </div>
              <button type="button" disabled={isWished} onClick={() => press(session)} aria-label={`${action}, ${clock(session.start)} ${session.kind}`}>
                {action}
              </button>
            </li>
          );
        })}
      </ul>
      <p className={answer.refused ? "answer no" : "answer"} role="status">{answer.text}</p>
    </div>
  );
}
