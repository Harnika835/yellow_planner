import React from 'react';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  return (
    <aside className="floating-wa-container" aria-label="WhatsApp Support">
      <a
        href="https://wa.me/918099551438"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="floating-wa__pulse" />
        <span className="floating-wa__tooltip">Chat on WhatsApp</span>
        <img
          className="floating-wa__icon"
          src="/images/Whatsapp_icon-icons.com_66931.png"
          alt=""
        />
      </a>
    </aside>
  );
}
