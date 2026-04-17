import React from 'react';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const phoneNumber = '+919479506121';
  const message = 'Hello, I am interested in your Ashwagandha products.';
  const href = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="whatsapp-button" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" className="whatsapp-icon" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 2.9C8.8 2.9 2.9 8.8 2.9 16c0 2.3.6 4.5 1.7 6.4L2.5 30l7.8-2c1.9 1 4 1.5 6.2 1.5 7.2 0 13.1-5.9 13.1-13.1S23.2 2.9 16 2.9zm0 24.1c-1.9 0-3.8-.5-5.5-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.9 0-6.1 5-11.1 11.1-11.1s11.1 5 11.1 11.1-5 11.1-11.1 11.1zm6.1-8.2c-.3-.2-2-.1-2.3-.8-.3-.7-.5-.7-.7-.3-.2.4-.8 1-.9 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.6-1.6-1-1-1.3-1.4-1.5-1.7-.2-.3 0-.5.2-.6.1-.1.3-.4.5-.6.2-.2.3-.4.4-.6.2-.3.1-.6 0-.8-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.1.2 2.2 3.3 5.2 4.6 2.4 1 3 1 4.1.9.9-.1 2-1 2.3-2s.3-1.7.2-2c-.1-.1-.3-.2-.6-.3z" fill="#FFF"/>
      </svg>
    </a>
  );
}
