"use client";

import { useEffect, useState } from "react";
import { getElapsed, type Elapsed } from "@/lib/date";
import { formatDayMonth, getNextBirthday } from "@/lib/birthday";
import { site } from "@/content/site";
import { useActiveMotion } from "@/lib/useActiveMotion";
import SectionReveal from "./SectionReveal";
import OneSignalPush from "./OneSignalPush";

// ---------------------------------------------------------------------------
// Countdown — penghitung "sudah bersama selama ..." (hari, jam, menit, detik).
// ---------------------------------------------------------------------------
// Nilai awal `null` supaya server & browser tidak berbeda (hindari hydration
// mismatch); nilainya baru dihitung setelah komponen terpasang di browser,
// lalu diperbarui tiap 1 detik. Interval dibersihkan saat unmount.

const pad = (n: number) => String(n).padStart(2, "0");

function Stat({ label, value }: { label: string; value: number | null }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-border bg-card/70 px-2 py-4 shadow-sm backdrop-blur-sm sm:px-3 sm:py-5">
      <span className="font-heading text-[clamp(1.75rem,8vw,3rem)] leading-none tabular-nums text-primary">
        {value === null ? "–" : value}
      </span>
      <span className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-accent sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [elapsed, setElapsed] = useState<Elapsed | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  // Interval 1 detik hanya berjalan saat penghitung terlihat — hemat CPU di HP
  // lemah; angkanya dihitung ulang begitu kembali terlihat.
  const { ref, active } = useActiveMotion<HTMLElement>();

  useEffect(() => {
    if (!active) return;
    const update = () => {
      const current = new Date();
      setElapsed(getElapsed(site.startDate, current));
      setNow(current);
    };
    // Hitung langsung setelah mount, lalu berdetak tiap detik.
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <section
      ref={ref}
      id="penghitung"
      className="mx-auto w-full max-w-2xl px-5 py-20 text-center sm:px-8"
    >
      <SectionReveal>
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Sejak {site.startDate.slice(0, 10).split("-").reverse().join("/")}
        </p>
        <h2 className="mt-3 text-[clamp(1.6rem,7vw,2.5rem)] text-primary">
          Kita sudah bersama selama
        </h2>
      </SectionReveal>

      {elapsed?.invalid ? (
        <p className="mt-8 text-base text-foreground/70">
          Tanggal jadian belum diisi dengan benar, tapi kita tetap bersama kok.
        </p>
      ) : (
        <SectionReveal
          delay={0.1}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
        >
          <Stat label="Hari" value={elapsed?.days ?? null} />
          <Stat label="Jam" value={elapsed?.hours ?? null} />
          <Stat label="Menit" value={elapsed?.minutes ?? null} />
          <Stat label="Detik" value={elapsed?.seconds ?? null} />
        </SectionReveal>
      )}

      <SectionReveal className="mt-16">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Ulang tahun berikutnya
        </p>
        <h2 className="mt-3 text-[clamp(1.4rem,6vw,2rem)] text-primary">
          Hari spesial kalian
        </h2>
      </SectionReveal>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5">
        {site.birthdays.map((person) => {
          const left = now ? getNextBirthday(person.date, now) : null;
          return (
            <div
              key={person.name}
              className="rounded-2xl border border-border bg-card/70 p-5 text-left shadow-sm backdrop-blur-sm"
            >
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                {formatDayMonth(person.date)}
              </p>
              <p className="mt-1 font-heading text-lg leading-snug text-primary">
                {person.name}
              </p>

              {left?.invalid ? (
                <p className="mt-3 text-sm text-foreground/70">
                  Tanggal lahir belum diisi dengan benar.
                </p>
              ) : left?.isToday ? (
                <p className="mt-3 font-heading text-2xl text-primary">
                  Hari ini! 🎂
                </p>
              ) : (
                <>
                  <p className="mt-3 font-heading text-4xl tabular-nums text-primary">
                    {left ? left.days : "–"}
                    <span className="ml-2 text-sm font-normal text-foreground/70">
                      hari lagi
                    </span>
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-foreground/60">
                    {left
                      ? `${pad(left.hours)}:${pad(left.minutes)}:${pad(left.seconds)}`
                      : "–:–:–"}
                  </p>
                </>
              )}
            </div>
          );
        })}
      </div>

      <OneSignalPush />
    </section>
  );
}
