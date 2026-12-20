import { Phone, MessageCircle } from 'lucide-react';
import { PHONE_TEL, WHATSAPP_URL } from '../constants';

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <div className="flex gap-3">
        <a
          href={PHONE_TEL}
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-charcoal text-sm font-medium text-cream transition-colors duration-300 active:bg-black"
        >
          <Phone size={16} strokeWidth={1.5} />
          Call Now
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white text-sm font-medium text-charcoal transition-colors duration-300 active:bg-cream"
        >
          <MessageCircle size={16} strokeWidth={1.5} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
