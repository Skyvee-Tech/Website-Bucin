// ---------------------------------------------------------------------------
// birthday — hitung sisa waktu ke ulang tahun berikutnya (WIB)
// ---------------------------------------------------------------------------
// Tanggal lahir disimpan "YYYY-MM-DD". Yang dipakai hanya bulan & hari; tahun
// untuk validasi. WIB = UTC+7, tanpa DST, jadi cukup geser 7 jam.

export type BirthdayRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  invalid: boolean; // true kalau dateISO bukan tanggal yang valid
};

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

const EMPTY: BirthdayRemaining = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isToday: false,
  invalid: false,
};

function parseBirthday(dateISO: string): { month: number; day: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateISO);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  // Tolak tanggal yang "meluber" (mis. 30 Februari).
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { month, day };
}

export function getNextBirthday(
  dateISO: string,
  now: Date = new Date(),
): BirthdayRemaining {
  const parsed = parseBirthday(dateISO);
  if (!parsed) return { ...EMPTY, invalid: true };

  // Komponen tanggal "hari ini" menurut WIB.
  const wib = new Date(now.getTime() + WIB_OFFSET_MS);
  const year = wib.getUTCFullYear();
  const month = wib.getUTCMonth() + 1;
  const day = wib.getUTCDate();

  if (month === parsed.month && day === parsed.day) {
    return { ...EMPTY, isToday: true };
  }

  // Ulang tahun berikutnya pukul 00:00 WIB.
  let target = Date.UTC(year, parsed.month - 1, parsed.day) - WIB_OFFSET_MS;
  if (target <= now.getTime()) {
    target = Date.UTC(year + 1, parsed.month - 1, parsed.day) - WIB_OFFSET_MS;
  }

  const totalSeconds = Math.max(0, Math.floor((target - now.getTime()) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isToday: false,
    invalid: false,
  };
}

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// "2008-06-02" -> "2 Juni" (untuk label kartu, tanpa tahun).
export function formatDayMonth(dateISO: string): string {
  const parsed = parseBirthday(dateISO);
  if (!parsed) return "";
  return `${parsed.day} ${MONTHS[parsed.month - 1]}`;
}

// Tanggal WIB "YYYY-MM-DD" — dipakai untuk kunci banner & skrip notifikasi.
export function getWibDateKey(now: Date = new Date()): string {
  return new Date(now.getTime() + WIB_OFFSET_MS).toISOString().slice(0, 10);
}
