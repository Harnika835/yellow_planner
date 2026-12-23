import React, { useState } from 'react';
import { EVENT_TYPES, WHATSAPP_NUMBER } from '../data';
import SlotPicker, { formatSlot } from './SlotPicker';

// Enquiry form. On submit it opens WhatsApp (app or web) with the details already typed
// out, addressed to the Yellow Planners number, so every enquiry actually reaches the team.
export default function EnquiryForm({ withSlots = false }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    type: EVENT_TYPES[0],
    date: '',
    guests: '',
    city: '',
    message: '',
  });
  const [callDay, setCallDay] = useState(null);
  const [callSlot, setCallSlot] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please tell us your name.');
    if (form.phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid phone number.');
    setError('');

    const call =
      callDay &&
      `Preferred call: ${callDay.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}${
        callSlot ? `, ${formatSlot(callSlot)} IST` : ''
      }`;
    const details = [
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event: ${form.type}`,
      form.date && `Event date: ${form.date}`,
      form.guests.trim() && `Guests: ${form.guests.trim()}`,
      form.city.trim() && `City / venue: ${form.city.trim()}`,
      form.message.trim() && `Notes: ${form.message.trim()}`,
      call,
    ].filter(Boolean);
    const lines = ['Hi Yellow Planners! I would like to plan an event.', '', ...details];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <form className="yp-form" onSubmit={submit} noValidate>
      {withSlots && (
        <SlotPicker day={callDay} slot={callSlot} onDay={setCallDay} onSlot={setCallSlot} />
      )}
      <div className="yp-form__row">
        <label>
          <span>Your name *</span>
          <input value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label>
          <span>Phone *</span>
          <input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" />
        </label>
      </div>
      <div className="yp-form__row">
        <label>
          <span>Occasion</span>
          <select value={form.type} onChange={set('type')}>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Event date</span>
          <input type="date" value={form.date} onChange={set('date')} />
        </label>
      </div>
      <div className="yp-form__row">
        <label>
          <span>Approx. guests</span>
          <input value={form.guests} onChange={set('guests')} inputMode="numeric" />
        </label>
        <label>
          <span>City / venue</span>
          <input value={form.city} onChange={set('city')} />
        </label>
      </div>
      <label>
        <span>Tell us about your celebration</span>
        <textarea rows="4" value={form.message} onChange={set('message')} />
      </label>

      {error && <p className="yp-form__error" role="alert">{error}</p>}
      {sent && !error && (
        <p className="yp-form__ok" role="status">
          WhatsApp has opened with your details. Just press send and we'll reply shortly.
        </p>
      )}

      <button type="submit" className="yp-btn yp-btn--ink">Send on WhatsApp</button>
    </form>
  );
}
