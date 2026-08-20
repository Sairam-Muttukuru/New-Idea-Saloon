import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hi%20Lumen%20Salon,%20I%20want%20to%20inquire%20about%20a%20hair%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-black flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer group ring-4 ring-[#25D366]/20"
      aria-label="Open WhatsApp Chat"
    >
      <MessageCircle size={28} className="text-black fill-black" />
    </a>
  );
}
