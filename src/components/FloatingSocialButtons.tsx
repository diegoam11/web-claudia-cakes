'use client';

import Image from 'next/image';
import { WhatsappLink } from '@/components/WhatsappLink';
import { TIKTOK_URL } from '@/lib/constants';

export function FloatingSocialButtons() {
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col gap-3">
      <a
        href={TIKTOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Seguir a Claudia Cakes en TikTok"
        title="TikTok"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
      >
        <Image
          src="/images/tiktok.svg"
          alt="TikTok"
          width={26}
          height={26}
          className="h-6 w-6 brightness-0 invert"
        />
      </a>

      <WhatsappLink
        ariaLabel="Contactar a Claudia Cakes por WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-all duration-200 hover:-translate-y-1 hover:bg-[#1ebe5d] hover:shadow-xl"
      >
        <Image
          src="/images/whatsapp.svg"
          alt="WhatsApp"
          width={28}
          height={28}
          className="h-7 w-7 brightness-0 invert"
        />
      </WhatsappLink>
    </div>
  );
}
