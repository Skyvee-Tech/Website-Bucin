"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { getNextBirthday, getWibDateKey } from "@/lib/birthday";
import { useAudio } from "./AudioProvider";

// ---------------------------------------------------------------------------
// BirthdayNotice — banner "hari ini ulang tahun ..." (fallback tanpa push).
// ---------------------------------------------------------------------------
// Muncul setelah gerbang dibuka. Ditutup sekali per hari per orang lewat
// localStorage, jadi tidak mengganggu saat halaman dimuat ulang di hari yang
// sama. Notifikasi push tetap ditangani OneSignal (lihat OneSignalPush).

type Notice = { name: string; key: string };

export default function BirthdayNotice() {
  const { started } = useAudio();
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (!started) return;
    const timer = window.setTimeout(() => {
      const now = new Date();
      const match = site.birthdays.find(
        (person) => getNextBirthday(person.date, now).isToday,
      );
      if (!match) return;

      const key = `birthday-notice-${getWibDateKey(now)}-${match.name}`;
      try {
        if (window.localStorage.getItem(key)) return;
      } catch {
        // localStorage bisa diblokir; banner tetap ditampilkan.
      }
      setNotice({ name: match.name, key });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [started]);

  if (!notice) return null;

  const close = () => {
    try {
      window.localStorage.setItem(notice.key, "1");
    } catch {
      // diabaikan
    }
    setNotice(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      role="status"
      className="fixed inset-x-4 z-[54] mx-auto max-w-sm rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur-md"
      style={{ top: "calc(env(safe-area-inset-top) + 0.75rem)" }}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl leading-none" aria-hidden="true">
          🎂
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-sm leading-snug text-primary">
            Hari ini ulang tahun {notice.name}!
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-foreground/70">
            Jangan lupa ucapkan dan doakan yang terbaik.
          </p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Tutup ucapan ulang tahun"
          className="-mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground/60 transition active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
