import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/data/siteConfig";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello SA Coro Pack, I would like to inquire about corrugated boxes / packaging products."
  );

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] sm:right-5 sm:bottom-5 sm:h-13 sm:w-13"
    >
      <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}