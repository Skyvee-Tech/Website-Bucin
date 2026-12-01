// ---------------------------------------------------------------------------
// birthday-push — kirim notifikasi ulang tahun lewat API OneSignal.
// ---------------------------------------------------------------------------
// Dijalankan GitHub Actions tiap 00:00 WIB (17:00 UTC). Tanggal dicek di sini,
// jadi workflow tidak perlu tahu tanggal ulang tahunnya.
//
// Uji lokal tanpa mengirim:
//   npx tsx scripts/birthday-push.ts --dry-run
//   npx tsx scripts/birthday-push.ts --dry-run --date=2026-12-06
// Kirim sungguhan butuh env ONESIGNAL_API_KEY.

import { site } from "../src/content/site.ts";
import { getWibDateKey } from "../src/lib/birthday.ts";

const API_URL = "https://api.onesignal.com/notifications";
const SITE_URL = "https://skyvee-tech.github.io/Website-Bucin/";
const ICON_URL = `${SITE_URL}icons/icon-256.png`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const dateArg =
  args.find((a) => a.startsWith("--date="))?.slice(7) || process.env.PUSH_DATE;

function firstName(name: string): string {
  const first = name.split(" ")[0];
  return first.charAt(0) + first.slice(1).toLowerCase();
}

async function main() {
  const today = dateArg || getWibDateKey(new Date());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    throw new Error(`Tanggal tidak valid: ${today}`);
  }

  const matches = site.birthdays.filter(
    (person) => person.date.slice(5) === today.slice(5),
  );
  if (matches.length === 0) {
    console.log(`Tidak ada ulang tahun pada ${today}.`);
    return;
  }

  const apiKey = process.env.ONESIGNAL_API_KEY;
  if (!dryRun && !apiKey) {
    throw new Error("ONESIGNAL_API_KEY belum diisi (GitHub Secret).");
  }

  for (const person of matches) {
    const name = firstName(person.name);
    const payload = {
      app_id: site.oneSignalAppId,
      target_channel: "push",
      included_segments: ["Subscribed Users"],
      headings: { en: `🎂 Ulang tahun ${name}` },
      contents: {
        en: `Hari ini ${name} ulang tahun. Jangan lupa ucapkan dan doakan yang terbaik!`,
      },
      url: SITE_URL,
      chrome_web_icon: ICON_URL,
    };

    if (dryRun) {
      console.log("[dry-run]", JSON.stringify(payload));
      continue;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json; charset=utf-8",
        authorization: `Key ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });
    const body = await res.text();
    if (!res.ok) {
      throw new Error(`OneSignal ${res.status}: ${body}`);
    }
    console.log(`Terkirim untuk ${name} (HTTP ${res.status}).`);
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
