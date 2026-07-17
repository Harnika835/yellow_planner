import React, { useEffect } from 'react';
import './TestimonialModal.css';

const RoundedStar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#FCA83C" stroke="#FCA83C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

export default function TestimonialModal({ isOpen, onClose, testimonial }) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !testimonial) return null;

  return (
    <div className="tm-overlay" onClick={onClose}>
      <div className="tm-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="tm-close-btn" onClick={onClose} aria-label="Close testimonial">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Left Side: Image */}
        <div className="tm-image-section">
          <img src={testimonial.img} alt={testimonial.name} className="tm-img" />
        </div>

        {/* Right Side: Content */}
        <div className="tm-content-section">
          <h3 className="tm-name">{testimonial.name}</h3>
          
          <div className="tm-stars">
            {Array.from({ length: testimonial.stars || 5 }).map((_, j) => (
              <RoundedStar key={j} size={20} />
            ))}
          </div>
          
          <div className="tm-text-container">
            {testimonial.fullText.split('\n\n').map((paragraph, index) => (
              <p key={index} className="tm-paragraph">
                {paragraph.split('\n').map((line, lineIdx) => (
                  <React.Fragment key={lineIdx}>
                    {line}
                    {lineIdx < paragraph.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
