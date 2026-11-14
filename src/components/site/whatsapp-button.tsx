import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="floating-action fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-600/30 transition hover:scale-105 sm:right-5"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20 motion-reduce:animate-none" />
      <MessageCircle className="relative h-7 w-7" />
    </a>
  );
}
