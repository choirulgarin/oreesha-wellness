import type { Metadata } from "next";
import { Mark } from "@/components/logo";
import { ACUPUNCTURE, SITE, WA_MESSAGES, formatPrice, perSession, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  telephone: `+${SITE.whatsapp}`,
  areaServed: { "@type": "AdministrativeArea", name: "Kabupaten Tuban" },
  sameAs: [`https://www.instagram.com/${SITE.instagram}/`],
  makesOffer: ACUPUNCTURE.flatMap((t) =>
    t.options.map((o) => ({
      "@type": "Offer",
      price: o.price,
      priceCurrency: "IDR",
      itemOffered: { "@type": "Service", name: `Akupunktur ${t.name}, ${o.sessions}x terapi` },
    })),
  ),
};

export default function PricelistPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden bg-plum text-cream">
        <Mark className="pointer-events-none absolute -right-16 top-0 w-60 text-plum-soft md:left-[calc(50%+14rem)] md:right-auto md:w-80" />
        <div className="relative mx-auto max-w-3xl px-5 pb-10 pt-14 md:px-8 md:pb-14 md:pt-20">
          <h1 className="display text-6xl md:text-8xl">Akupunktur</h1>
          <p className="mt-4 max-w-sm text-lg text-sand">
            Pilih harga untuk booking lewat WhatsApp. Semua harga belum termasuk transport.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl divide-y divide-clay px-5 py-4 md:px-8 md:py-8">
        {ACUPUNCTURE.map((t) => (
          <section key={t.id} className="py-8" aria-labelledby={t.id}>
            <h2 id={t.id} className="display text-4xl font-normal">
              {t.name}
            </h2>
            <p className="mt-1 text-lg text-plum-soft">{t.includes}</p>
            <ul className="mt-4 grid sm:grid-cols-3 sm:gap-4">
              {t.options.map((o) => (
                <li key={o.sessions}>
                  <a
                    href={whatsappUrl(
                      `Halo Oreesha, saya mau booking Akupunktur ${t.name} ${o.sessions}x terapi (${formatPrice(o.price)}).`,
                    )}
                    className="-mx-3 grid grid-cols-[1fr_auto] items-center rounded-xl px-3 py-3 hover:bg-sand active:bg-sand sm:block"
                  >
                    <span className="font-medium text-clay-deep sm:block">{o.sessions}x terapi</span>
                    <span className="row-span-2 text-2xl font-semibold tabular-nums sm:block">
                      {formatPrice(o.price)}
                    </span>
                    <span className="text-plum-soft sm:block">{perSession(o)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="py-8">
          <h2 className="display text-4xl font-normal">Massage & spa</h2>
          <p className="mt-1 text-lg text-plum-soft">Pricelist terbaru sedang kami siapkan.</p>
          <a href={whatsappUrl(WA_MESSAGES.massage)} className="btn-primary mt-5 px-6 py-3.5">
            Tanya harga di WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}
