import Link from "next/link";
import { WA_MESSAGES, whatsappUrl } from "@/lib/site";
import { Logo } from "./logo";

const LINKS = [
  { label: "Layanan & harga", href: "/#layanan" },
  { label: "Akupunktur", href: "/#akupunktur" },
  { label: "Untuk penginapan", href: "/penginapan" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <Link href="/" aria-label="Oreesha Wellness, beranda">
          <Logo />
        </Link>
        <nav aria-label="Utama" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-plum-soft hover:text-plum">
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={whatsappUrl(WA_MESSAGES.general)} className="btn-primary px-5 py-2.5">
          Chat WhatsApp
        </a>
      </div>
      <nav
        aria-label="Utama"
        className="flex gap-6 overflow-x-auto whitespace-nowrap px-5 pb-3 text-sm md:hidden"
      >
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="py-1 text-plum-soft">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
