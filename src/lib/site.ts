/** Domain production dari Vercel, supaya canonical dan gambar share ikut domain yang aktif. */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * Satu sumber data untuk seluruh situs.
 * Ganti harga, jam, atau nomor di sini saja; semua halaman ikut berubah.
 */
export const SITE = {
  name: "Oreesha Wellness",
  url: productionHost ? `https://${productionHost}` : "http://localhost:3000",
  description:
    "Pricelist akupunktur Oreesha Wellness di Tuban: Facelift, Slimming, dan Medical. Tersedia paket 1x, 6x, dan 12x terapi.",
  whatsapp: "628884903506",
  instagram: "oreesha_wellness",
} as const;

export type PackageOption = { sessions: number; price: number };

export type Treatment = {
  id: string;
  name: string;
  includes: string;
  options: PackageOption[];
};

/** Pricelist akupunktur, Desember 2026. */
export const ACUPUNCTURE: Treatment[] = [
  {
    id: "facelift",
    name: "Facelift",
    includes: "Totok wajah, akupunktur, dan face mask",
    options: [
      { sessions: 1, price: 180_000 },
      { sessions: 6, price: 850_000 },
      { sessions: 12, price: 1_600_000 },
    ],
  },
  {
    id: "slimming",
    name: "Slimming",
    includes: "Back massage, limfatik massage, akupunktur, dan slimming patch",
    options: [
      { sessions: 1, price: 200_000 },
      { sessions: 6, price: 950_000 },
      { sessions: 12, price: 1_800_000 },
    ],
  },
  {
    id: "medical",
    name: "Medical",
    includes: "Cek tensi, akupunktur sesuai keluhan, dan herbal tea",
    options: [
      { sessions: 1, price: 130_000 },
      { sessions: 6, price: 700_000 },
      { sessions: 12, price: 1_100_000 },
    ],
  },
];

const rupiah = new Intl.NumberFormat("id-ID");

export function formatPrice(value: number) {
  return `Rp${rupiah.format(value)}`;
}

/** "sekali datang" atau harga rata-rata per sesi, dibulatkan ke ribuan. */
export function perSession({ sessions, price }: PackageOption) {
  if (sessions === 1) return "sekali datang";
  const average = price / sessions / 1000;
  const prefix = Number.isInteger(average) ? "" : "± ";
  return `${prefix}Rp${Math.round(average)} ribu per sesi`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "Halo Oreesha, saya mau tanya soal layanan.",
  massage: "Halo Oreesha, saya mau tanya harga massage dan spa.",
} as const;
