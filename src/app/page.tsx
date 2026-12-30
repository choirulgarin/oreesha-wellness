import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { Mark } from "@/components/logo";
import { SITE, TREATMENTS, TREATMENT_GROUPS, WA_MESSAGES, formatPrice, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const STANDARDS = [
  {
    title: "Terapis perempuan, berseragam",
    text: "Terapis kami membawa kartu identitas Oreesha saat datang.",
  },
  {
    title: "Kondisi ditanyakan dulu",
    text: "Ibu hamil dan bayi selalu melewati screening singkat sebelum perawatan dimulai.",
  },
  {
    title: "Linen sekali pakai",
    text: "Alat, bahan, linen, dan handuk kami bawa sendiri. Anda cukup menyiapkan tempat.",
  },
  {
    title: "Produk aman untuk bayi",
    text: "Untuk bayi dan anak kami memakai produk food-grade dan hypoallergenic.",
  },
];

const FAQ = [
  {
    q: "Area mana saja yang dilayani?",
    a: "Tuban dan sekitarnya. Kalau rumah Anda di luar Tuban, kirim alamatnya lewat WhatsApp dan kami cek dulu.",
  },
  {
    q: "Apa yang perlu disiapkan di rumah?",
    a: "Ruang yang tenang dan cukup untuk berbaring. Perlengkapan lainnya kami bawa.",
  },
  {
    q: "Bolehkah pijat saat hamil?",
    a: "Tergantung usia kandungan dan kondisi ibu, jadi kami tanyakan sebelum jadwal dikonfirmasi. Kalau kehamilan Anda berisiko atau sedang dipantau dokter, mintalah izin dokter dulu.",
  },
  {
    q: "Kalau ada yang kurang berkenan?",
    a: "Kabari kami lewat WhatsApp. Keluhan kami tangani paling lama 1×24 jam.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  telephone: `+${SITE.whatsapp}`,
  areaServed: { "@type": "AdministrativeArea", name: "Kabupaten Tuban" },
  sameAs: [`https://www.instagram.com/${SITE.instagram}/`],
  makesOffer: TREATMENTS.map((t) => ({
    "@type": "Offer",
    price: t.price,
    priceCurrency: "IDR",
    itemOffered: { "@type": "Service", name: t.name },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden bg-plum text-cream">
        <Mark className="pointer-events-none absolute -bottom-24 -right-28 w-[26rem] text-plum-soft md:-bottom-16 md:right-8 md:w-[34rem]" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
          <h1 className="display max-w-2xl text-5xl md:text-7xl">
            Spa untuk ibu dan si kecil, <em className="text-apricot">datang ke rumah.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-sand">
            Pijat dan spa untuk perempuan, ibu hamil, bayi, dan anak di Tuban. Terapis perempuan kami
            datang membawa semua perlengkapan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className="btn-primary bg-apricot px-7 py-4 text-plum hover:bg-cream">
              Booking kunjungan
            </a>
            <a href="#layanan" className="btn-secondary border-sand px-7 py-4 hover:bg-plum-soft">
              Lihat layanan & harga
            </a>
          </div>
        </div>
      </section>

      <section id="layanan" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl md:text-5xl">Layanan & harga</h2>
        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-16">
          {TREATMENT_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="display text-2xl text-clay-deep">{group.title}</h3>
              <ul className="mt-4 divide-y divide-sand border-y border-sand">
                {group.treatments.map((t) => (
                  <li key={t.id} className="grid grid-cols-[1fr_auto] gap-x-6 py-5">
                    <h4 className="text-lg font-semibold">{t.name}</h4>
                    <p className="text-lg font-semibold tabular-nums">{formatPrice(t.price)}</p>
                    <p className="text-plum-soft">{t.audience}</p>
                    <p className="text-right text-plum-soft tabular-nums">{t.minutes} menit</p>
                    <p className="col-span-2 mt-2 max-w-prose">{t.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-plum-soft">
          Butuh perawatan pasca melahirkan?{" "}
          <a
            className="font-medium text-clay-deep underline underline-offset-4"
            href={whatsappUrl("Halo Oreesha, saya mau tanya soal perawatan pasca melahirkan.")}
          >
            Tanya lewat WhatsApp
          </a>
          , karena perawatannya menyesuaikan kondisi ibu.
        </p>
      </section>

      <section id="akupunktur" className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="display text-4xl md:text-5xl">Akupunktur, langsung dengan pendirinya</h2>
            <a href={whatsappUrl(WA_MESSAGES.acupuncture)} className="btn-primary mt-8 px-7 py-4">
              Konsultasi akupunktur
            </a>
          </div>
          <div className="space-y-4 text-lg">
            <p>
              Akupunktur ditangani oleh Alvin Rizqa Kurnillah, pendiri Oreesha dan lulusan D4 Pengobat
              Tradisional Universitas Airlangga.
            </p>
            <p>
              Jarumnya steril dan sekali pakai. Ceritakan dulu keluhan Anda, lalu kami bantu menentukan
              apakah akupunktur cocok dan berapa sesi yang masuk akal.
            </p>
            <p className="text-base text-plum-soft">
              Akupunktur adalah perawatan pendamping dan tidak menggantikan pemeriksaan dokter.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl md:text-5xl">Standar setiap kunjungan</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
          {STANDARDS.map((s) => (
            <div key={s.title} className="border-t border-clay pt-4">
              <dt className="text-lg font-semibold">{s.title}</dt>
              <dd className="mt-1 text-plum-soft">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="booking" className="bg-plum">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 className="display text-4xl text-cream md:text-5xl">Booking kunjungan</h2>
          <p className="mb-10 mt-4 max-w-xl text-lg text-sand">
            Isi form ini dan WhatsApp akan terbuka dengan pesan yang sudah lengkap.
          </p>
          <BookingForm />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl md:text-5xl">Yang sering ditanyakan</h2>
        <div className="mt-8 divide-y divide-sand border-y border-sand">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer text-lg font-semibold">{f.q}</summary>
              <p className="mt-3 text-plum-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10">
          Mengelola hotel, homestay, atau guest house?{" "}
          <Link className="font-medium text-clay-deep underline underline-offset-4" href="/penginapan">
            Lihat kerja sama untuk penginapan
          </Link>
        </p>
      </section>
    </>
  );
}
