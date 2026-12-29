import { WhatsAppIcon } from "@/components/ui/Icons";
import { generalEnquiryLink } from "@/lib/booking";

export function WhatsAppButton() {
  return (
    <a
      href={generalEnquiryLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HappyDent on WhatsApp"
      className="group enter-up fixed right-4 bottom-4 z-40 flex h-14 items-center rounded-full bg-[#1faa53] text-white shadow-float [animation-delay:1.8s] sm:right-6 sm:bottom-6"
    >
      <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-[#1faa53] [animation:ping-soft_2.8s_ease-out_infinite]" />
      <span className="grid size-14 place-items-center"><WhatsAppIcon className="size-7" /></span>
      <span aria-hidden className="grid grid-cols-[0fr] text-sm font-bold transition-[grid-template-columns] duration-500 ease-glide group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap"><span className="pr-6">Chat on WhatsApp</span></span>
      </span>
    </a>
  );
}
