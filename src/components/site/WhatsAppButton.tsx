import { WhatsappIcon } from "./icons";

export function WhatsAppButton({ number, label }: { number: string; label: string }) {
  return (
    <a
      href={`https://wa.me/${number.replace(/\D/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      data-track="whatsapp_click"
      className="group fixed bottom-5 right-5 z-40 grid size-16 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 animate-bounce-slow"
    >
      <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
      <span aria-hidden className="animate-pulse-ring-delay absolute inset-0 rounded-full bg-[#25D366]" />
      <WhatsappIcon className="relative size-8" />
    </a>
  );
}
