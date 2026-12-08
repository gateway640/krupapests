import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[#dbe5df] bg-white/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-14px_rgba(6,31,24,0.35)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0b3b2d] px-3 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 text-[#f6d27a]" />
          Call
        </a>
        <Link
          href="/#home-inquiry-form"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#e9ae22] px-3 text-sm font-extrabold text-[#061f18]"
        >
          <MessageCircle className="h-4 w-4" />
          Send Enquiry
        </Link>
      </div>
    </div>
  );
}
