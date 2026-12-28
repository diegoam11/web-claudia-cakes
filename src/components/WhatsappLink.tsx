'use client';

import type { ReactNode } from 'react';
import { trackWhatsappClick } from '@/lib/api';
import { buildWhatsappUrl } from '@/lib/constants';

interface WhatsappLinkProps {
  cakeName?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function WhatsappLink({ cakeName, className, ariaLabel, children }: WhatsappLinkProps) {
  return (
    <a
      href={buildWhatsappUrl(cakeName)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsappClick()}
      className={className}
    >
      {children}
    </a>
  );
}
