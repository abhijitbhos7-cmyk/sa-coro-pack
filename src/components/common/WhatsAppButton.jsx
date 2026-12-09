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
      className="fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}