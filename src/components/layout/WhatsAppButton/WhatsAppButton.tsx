import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

const whatsappUrl = "https://wa.me/5492964557378";

export default function WhatsAppButton() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar a Cuore por WhatsApp"
    >
      <MessageCircle size={25} strokeWidth={2} />
    </a>
  );
}
