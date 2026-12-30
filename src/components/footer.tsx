import Link from "next/link";
import { SITE, WA_MESSAGES, whatsappUrl } from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-plum text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sand">
            Spa dan pijat home service untuk ibu, bayi, dan anak di {SITE.area}.
          </p>
        </div>
        <div>
          <h2 className="font-semibold">Hubungi kami</h2>
          <ul className="mt-3 space-y-2 text-sand">
            <li>
              <a className="hover:text-cream" href={whatsappUrl(WA_MESSAGES.general)}>
                WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="hover:text-cream" href={`https://www.instagram.com/${SITE.instagram}/`}>
                Instagram @{SITE.instagram}
              </a>
            </li>
            <li>
              Jam layanan {SITE.hours.open}–{SITE.hours.close}
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold">Halaman</h2>
          <ul className="mt-3 space-y-2 text-sand">
            <li>
              <Link className="hover:text-cream" href="/#layanan">
                Layanan & harga
              </Link>
            </li>
            <li>
              <Link className="hover:text-cream" href="/#booking">
                Booking
              </Link>
            </li>
            <li>
              <Link className="hover:text-cream" href="/penginapan">
                Kerja sama penginapan
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
