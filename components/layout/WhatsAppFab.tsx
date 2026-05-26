import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Здравствуйте! Хочу обсудить поставку.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-green-600"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
