"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const phoneNumber = "923153558383";
  const message = "Hello Suhail! I found your portfolio and would like to connect.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 rounded-full bg-green-600 p-3.5 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 sm:bottom-6 sm:right-6 sm:p-4"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
