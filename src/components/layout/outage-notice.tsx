import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { useT } from "@/lib/i18n";

export function OutageNotice({ message, className = "" }: { message: string; className?: string }) {
  const t = useT();
  return (
    <div className={`outage ${className}`} role="status">
      <p className="font-semibold">{t("Online service is temporarily unavailable.")}</p>
      <p className="mt-1">{t(message)}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button asChild className="h-11">
          <a href={business.phoneHref}>
            <Phone aria-hidden="true" />
            {business.phone}
          </a>
        </Button>
        <Button asChild variant="outline" className="h-11">
          <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
