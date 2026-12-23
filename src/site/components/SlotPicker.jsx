import React, { useState } from 'react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Half-hour call slots, 11:00 AM to 6:30 PM (IST).
const SLOTS = Array.from({ length: 16 }, (_, i) => {
  const mins = 11 * 60 + i * 30;
  return { h: Math.floor(mins / 60), m: mins % 60 };
});

export const formatSlot = ({ h, m }) =>
  `${String(((h + 11) % 12) + 1).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;

const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();

// Month calendar plus time slots for picking when we should call. Past days and
// past times today can't be picked. Purely a preference: it goes into the WhatsApp message.
export default function SlotPicker({ day, slot, onDay, onSlot }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array(month.getDay()).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ];
  const atFirstMonth = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
  const shift = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  const now = new Date();
  const slotPassed = (s) => sameDay(day, now) && s.h * 60 + s.m <= now.getHours() * 60 + now.getMinutes();

  return (
    <div className="yp-slots">
      <div className="yp-cal">
        <div className="yp-cal__head">
          <p className="yp-display-italic">
            {month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
          </p>
          <div>
            <button type="button" onClick={() => shift(-1)} disabled={atFirstMonth} aria-label="Previous month">←</button>
            <button type="button" onClick={() => shift(1)} aria-label="Next month">→</button>
          </div>
        </div>
        <div className="yp-cal__grid">
          {WEEKDAYS.map((w) => (
            <span key={w} className="yp-cal__wd">{w}</span>
          ))}
          {cells.map((d, i) =>
            d ? (
              <button
                key={i}
                type="button"
                disabled={d < today}
                className={sameDay(d, day) ? 'is-active' : ''}
                onClick={() => {
                  onDay(d);
                  onSlot(null);
                }}
              >
                {d.getDate()}
              </button>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      </div>

      <div className="yp-times">
        <p className="yp-display-italic">
          {day
            ? day.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
            : 'Pick a day'}
        </p>
        <p className="yp-times__tz">India time (GMT+5:30)</p>
        {day ? (
          <div className="yp-times__grid">
            {SLOTS.map((s) => (
              <button
                key={formatSlot(s)}
                type="button"
                disabled={slotPassed(s)}
                className={slot && formatSlot(slot) === formatSlot(s) ? 'is-active' : ''}
                onClick={() => onSlot(s)}
              >
                {formatSlot(s)}
              </button>
            ))}
          </div>
        ) : (
          <p className="yp-times__hint">Choose a date on the calendar to see call times.</p>
        )}
      </div>
    </div>
  );
}
