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
    "Spa dan pijat home service di Tuban untuk perempuan, ibu hamil, ibu pasca melahirkan, bayi, dan anak. Terapis perempuan datang ke rumah dengan perlengkapan sendiri.",
  whatsapp: "628884903506",
  phoneDisplay: "+62 888-4903-506",
  instagram: "oreesha_wellness",
  area: "Tuban, Jawa Timur",
  hours: { open: "09.00", close: "20.00" },
} as const;

export type Treatment = {
  id: string;
  name: string;
  audience: string;
  minutes: number;
  price: number;
  description: string;
};

export type TreatmentGroup = {
  title: string;
  treatments: Treatment[];
};

export const TREATMENT_GROUPS: TreatmentGroup[] = [
  {
    title: "Untuk ibu",
    treatments: [
      {
        id: "signature",
        name: "Signature Body Massage",
        audience: "Perempuan dewasa",
        minutes: 60,
        price: 155_000,
        description: "Pijat seluruh tubuh untuk badan yang pegal dan lelah.",
      },
      {
        id: "prenatal",
        name: "Prenatal Massage",
        audience: "Ibu hamil",
        minutes: 60,
        price: 165_000,
        description:
          "Pijat lembut khusus kehamilan. Usia kandungan dan kondisi ibu kami tanyakan dulu.",
      },
      {
        id: "paket-spa",
        name: "Paket SPA",
        audience: "Perempuan dewasa",
        minutes: 150,
        price: 380_000,
        description: "Perawatan lengkap dua setengah jam, tanpa keluar rumah.",
      },
      {
        id: "pengantin",
        name: "SPA Pengantin",
        audience: "Calon pengantin perempuan",
        minutes: 120,
        price: 450_000,
        description: "Perawatan tubuh menjelang hari pernikahan.",
      },
    ],
  },
  {
    title: "Untuk bayi & anak",
    treatments: [
      {
        id: "baby",
        name: "Baby Spa + Baby Gym",
        audience: "Bayi 3–24 bulan",
        minutes: 45,
        price: 90_000,
        description: "Berendam, gerak ringan, dan pijat bayi.",
      },
      {
        id: "kids",
        name: "Kids Massage",
        audience: "Anak 2–10 tahun",
        minutes: 60,
        price: 130_000,
        description: "Pijat dengan tekanan ringan untuk anak yang aktif.",
      },
      {
        id: "mom-baby",
        name: "Mom & Baby Package",
        audience: "Ibu dan bayi",
        minutes: 90,
        price: 220_000,
        description: "Bayi dan ibu dirawat bergantian dalam satu kunjungan.",
      },
    ],
  },
];

export const TREATMENTS = TREATMENT_GROUPS.flatMap((g) => g.treatments);

const rupiah = new Intl.NumberFormat("id-ID");

export function formatPrice(value: number) {
  return `Rp${rupiah.format(value)}`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "Halo Oreesha, saya mau tanya soal layanan home service.",
  acupuncture: "Halo Oreesha, saya mau konsultasi soal akupunktur.",
  lodging:
    "Halo Oreesha, saya dari penginapan dan tertarik membahas kerja sama layanan spa untuk tamu.",
} as const;
