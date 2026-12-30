import type { Metadata } from "next";
import { SITE, WA_MESSAGES, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kerja sama spa untuk hotel & penginapan di Tuban",
  description:
    "Layanan spa ibu, bayi, dan anak untuk tamu hotel, homestay, dan guest house di Tuban. Tanpa biaya di muka dan tanpa ruang khusus.",
  alternates: { canonical: "/penginapan" },
};

const SCHEMES = [
  {
    title: "Layanan di kamar",
    text: "Tamu memesan lewat resepsionis, terapis datang ke kamar. Anda cukup menaruh kartu menu.",
    need: "Tidak perlu ruang khusus",
    start: true,
  },
  {
    title: "Paket menginap",
    text: "Perawatan jadi bagian dari paket yang Anda jual, misalnya honeymoon, persiapan pengantin, atau liburan keluarga.",
    need: "Jadwal dikirim paling lambat H-2",
  },
  {
    title: "Spa corner",
    text: "Satu ruang yang belum terpakai kami tata menjadi ruang perawatan ibu dan anak.",
    need: "Ruang minimal 3×4 meter, listrik, dan air",
  },
];

const STEPS = [
  {
    title: "Pertemuan 30 menit",
    text: "Kita sepakati skema, harga untuk tamu, dan alur pemesanan.",
  },
  {
    title: "Persiapan",
    text: "Kami siapkan kartu menu dan beri briefing singkat untuk tim Anda.",
  },
  {
    title: "Uji coba 3 bulan",
    text: "Layanan berjalan dan rekap transaksi kami kirim tiap akhir bulan.",
  },
  {
    title: "Evaluasi bersama",
    text: "Dari angka dan masukan tamu, kedua pihak memutuskan lanjut atau berhenti.",
  },
];

export default function LodgingPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h1 className="display max-w-3xl text-5xl md:text-6xl">
          Layanan spa untuk tamu Anda, <em className="text-clay-deep">tanpa membangun spa.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-plum-soft">
          Untuk hotel, homestay, dan guest house di Tuban yang menerima tamu keluarga. Terapis, alat, dan
          bahan dari Oreesha. Penginapan mendapat bagian dari setiap perawatan.
        </p>
        <a href={whatsappUrl(WA_MESSAGES.lodging)} className="btn-primary mt-9 px-7 py-4">
          Jadwalkan pertemuan
        </a>
      </section>

      <section className="bg-plum text-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <h2 className="display text-4xl md:text-5xl">Tiga cara bekerja sama</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {SCHEMES.map((s) => (
              <div key={s.title} className="flex flex-col border-t border-apricot pt-5">
                <h3 className="display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sand">{s.text}</p>
                <p className="mt-4 font-medium">{s.need}</p>
                {s.start && <p className="mt-1 text-apricot">Paling mudah untuk memulai</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display text-4xl md:text-5xl">Mulai dari uji coba, tanpa ikatan panjang</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <p className="display text-3xl text-clay-deep">{i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-plum-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-sand">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="display text-3xl md:text-4xl">Tidak ada biaya di muka</h2>
            <p className="mt-3 max-w-xl">
              Terapis perempuan, berseragam, dan mengikuti aturan keluar-masuk penginapan Anda. Jam
              layanan {SITE.hours.open}–{SITE.hours.close}.
            </p>
          </div>
          <a href={whatsappUrl(WA_MESSAGES.lodging)} className="btn-primary px-7 py-4">
            Bahas lewat WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
