import React from 'react';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  return (
    <aside className="floating-wa-container" aria-label="WhatsApp Support">
      <a
        href="https://wa.me/91987654321"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="floating-wa__pulse" />
        <span className="floating-wa__tooltip">Chat on WhatsApp</span>
        <svg
          className="floating-wa__icon"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 3C9.716 3 3 9.716 3 18c0 2.828.784 5.474 2.146 7.734L3.2 32.8l7.25-1.902A14.93 14.93 0 0018 33c8.284 0 15-6.716 15-15 0-8.284-6.716-15-15-15zm8.73 21.268c-.366 1.03-1.815 1.89-2.52 2.012-.68.118-1.554.168-4.524-.963-3.797-1.446-6.262-5.324-6.452-5.577-.183-.254-1.543-2.052-1.543-3.913 0-1.862.976-2.776 1.32-3.158.344-.382.75-.478 1.002-.478.252 0 .504 0 .724.012.234.012.548-.09.858.654.324.78 1.102 2.686 1.202 2.888.1.202.166.44.03.704-.136.264-.206.428-.406.662-.2.234-.42.52-.6.704-.2.198-.408.414-.176.812.232.398 1.03 1.7 2.21 2.752 1.516 1.35 2.794 1.768 3.194 1.966.4.198.636.166.87-.104.234-.27 1-.1.164 1.268-1.564.268-.4.538-.334.9-.2.366.136 2.32 1.094 2.716 1.29.398.198.664.298.76.46.098.164.098 1.008-.268 2.038z"
            fill="#FFFFFF"
          />
        </svg>
      </a>
    </aside>
  );
}
