import React from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "../data/portfolio";

// Tombol melayang kanan bawah (ikon gelembung chat seperti mockup).
// Netlify hanya memunculkan drawer/badge di kiri/tengah bawah pada deploy preview, jadi kanan bawah aman.
export const FloatingWhatsApp = () => (
  <a
    href={waLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat WhatsApp"
    title="Chat WhatsApp"
    className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-olive text-rice no-underline shadow-[0_10px_28px_rgba(32,36,31,0.3)] transition-transform hover:scale-105 motion-reduce:transition-none sm:bottom-6 sm:right-6"
    data-testid="floating-whatsapp"
  >
    <MessageCircle className="h-6 w-6" aria-hidden="true" />
  </a>
);
