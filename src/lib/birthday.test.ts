import test from "node:test";
import assert from "node:assert/strict";
import {
  formatDayMonth,
  getNextBirthday,
  getWibDateKey,
} from "./birthday.ts";

// Fika: 2 Juni (WIB). Greshya: 6 Desember (WIB).
const FIKA = "2008-06-02";
const GRESHYA = "2006-12-06";

test("sebelum ulang tahun: hitung sampai 00:00 WIB", () => {
  // 1 Juni 2026 23:59:59 WIB = 16:59:59 UTC
  const r = getNextBirthday(FIKA, new Date("2026-06-01T16:59:59Z"));
  assert.deepEqual(r, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 1,
    isToday: false,
    invalid: false,
  });
});

test("hari ulang tahun (WIB) ditandai isToday", () => {
  // 2 Juni 2026 00:00 WIB = 1 Juni 17:00 UTC
  const r = getNextBirthday(FIKA, new Date("2026-06-01T17:00:00Z"));
  assert.equal(r.isToday, true);
  assert.equal(r.days, 0);
});

test("WIB dipakai, bukan UTC: 5 Des 17:00 UTC sudah 6 Des WIB", () => {
  const r = getNextBirthday(GRESHYA, new Date("2026-12-05T17:00:00Z"));
  assert.equal(r.isToday, true);
});

test("setelah ulang tahun: lompat ke tahun berikutnya", () => {
  // 3 Juni 2026 00:00 WIB -> 2 Juni 2027 00:00 WIB = 364 hari
  const r = getNextBirthday(FIKA, new Date("2026-06-02T17:00:00Z"));
  assert.equal(r.invalid, false);
  assert.equal(r.isToday, false);
  assert.equal(r.days, 364);
  assert.equal(r.hours, 0);
});

test("rollover tahun: 5 Des 23:59:59 WIB tinggal 1 detik", () => {
  const r = getNextBirthday(GRESHYA, new Date("2026-12-05T16:59:59Z"));
  assert.equal(r.days, 0);
  assert.equal(r.seconds, 1);
  assert.equal(r.isToday, false);
});

test("tanggal tidak valid ditandai invalid", () => {
  assert.equal(getNextBirthday("2008-02-30").invalid, true);
  assert.equal(getNextBirthday("bukan-tanggal").invalid, true);
});

test("format tanggal Indonesia tanpa tahun", () => {
  assert.equal(formatDayMonth(FIKA), "2 Juni");
  assert.equal(formatDayMonth(GRESHYA), "6 Desember");
  assert.equal(formatDayMonth("2008-02-30"), "");
});

test("kunci tanggal WIB ikut bergeser dari UTC", () => {
  assert.equal(getWibDateKey(new Date("2026-12-05T17:00:00Z")), "2026-12-06");
  assert.equal(getWibDateKey(new Date("2026-12-05T16:59:59Z")), "2026-12-05");
});
