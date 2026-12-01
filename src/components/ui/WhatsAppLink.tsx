'use client';

import { useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { whatsappUrl } from '@/data/site';

type WhatsAppLinkProps = {
  message?: string;
  className?: string;
  children?: ReactNode;
};

export default function WhatsAppLink({
  message,
  className = '',
  children = 'Order via WhatsApp',
}: WhatsAppLinkProps) {
  const [notice, setNotice] = useState(false);
  const url = whatsappUrl(message);

  if (url) {
    return (
      <a
        className={`button ${className}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    );
  }

  return (
    <span className="inquiry-wrap">
      <button
        type="button"
        className={`button ${className}`}
        onClick={() => setNotice(!notice)}
        aria-expanded={notice}
      >
        {children}
        <ArrowUpRight size={16} aria-hidden="true" />
      </button>

      {notice && (
        <span className="contact-notice" role="status">
          Our WhatsApp details are coming soon. Please check
          back to start your custom order.
        </span>
      )}
    </span>
  );
}