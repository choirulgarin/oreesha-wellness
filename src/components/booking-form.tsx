"use client";

import { useState } from "react";
import { SITE, TREATMENT_GROUPS, TREATMENTS, formatPrice, whatsappUrl } from "@/lib/site";

const TIMES = ["Pagi (09.00–12.00)", "Siang (12.00–15.00)", "Sore (15.00–18.00)", "Malam (18.00–20.00)"];

/** "2027-01-05" -> "Selasa, 5 Januari 2027", tanpa pergeseran zona waktu. */
function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${value}T00:00:00Z`),
  );
}

export function buildBookingMessage(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const treatment = TREATMENTS.find((t) => t.id === get("treatment"));
  const lines = [
    `Nama: ${get("name")}`,
    treatment && `Layanan: ${treatment.name} (${formatPrice(treatment.price)})`,
    `Alamat: ${get("area")}`,
    get("date") && `Tanggal: ${formatDate(get("date"))}`,
    `Jam: ${get("time")}`,
    get("notes") && `Catatan: ${get("notes")}`,
  ];
  return ["Halo Oreesha, saya mau booking.", "", ...lines.filter(Boolean)].join("\n");
}

export function BookingForm() {
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = whatsappUrl(buildBookingMessage(new FormData(event.currentTarget)));
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl bg-ivory p-6 md:grid-cols-2 md:p-10">
      <label className="field">
        Nama
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        Layanan
        <select name="treatment" required defaultValue="">
          <option value="" disabled>
            Pilih layanan
          </option>
          {TREATMENT_GROUPS.map((g) => (
            <optgroup key={g.title} label={g.title}>
              {g.treatments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}, {formatPrice(t.price)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="field md:col-span-2">
        Kecamatan dan alamat singkat
        <input name="area" required placeholder="Contoh: Semanding, dekat balai desa" />
      </label>
      <label className="field">
        Tanggal
        <input name="date" type="date" required />
      </label>
      <label className="field">
        Jam
        <select name="time" required defaultValue={TIMES[0]}>
          {TIMES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="field md:col-span-2">
        Catatan (boleh kosong)
        <textarea name="notes" rows={3} placeholder="Contoh: umur bayi, usia kandungan, atau alergi" />
      </label>
      <div className="md:col-span-2">
        <button type="submit" className="btn-primary w-full px-7 py-4 md:w-auto">
          Kirim lewat WhatsApp
        </button>
        <p className="mt-3 text-sm text-plum-soft" aria-live="polite">
          {sentUrl ? (
            <>
              Pesan sudah disiapkan di WhatsApp, tinggal tekan kirim. Tidak terbuka?{" "}
              <a className="underline" href={sentUrl}>
                Buka WhatsApp
              </a>{" "}
              atau chat {SITE.phoneDisplay}.
            </>
          ) : (
            "Jadwal baru pasti setelah kami konfirmasi lewat chat."
          )}
        </p>
      </div>
    </form>
  );
}
