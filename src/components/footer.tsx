import { SITE, WA_MESSAGES, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-sand">
      <div className="mx-auto flex max-w-3xl flex-col gap-1 px-5 py-8 md:flex-row md:justify-between md:px-8">
        <a className="py-2 hover:underline" href={whatsappUrl(WA_MESSAGES.general)}>
          WhatsApp 0888-4903-506
        </a>
        <a className="py-2 hover:underline" href={`https://www.instagram.com/${SITE.instagram}/`}>
          Instagram @{SITE.instagram}
        </a>
      </div>
    </footer>
  );
}
