import assert from "node:assert/strict";
import { test } from "node:test";
import { Bot } from "grammy";
import {
  formatDate, formatPhone, formatSom, normalizePhone, parseSom, uzPhone,
} from "../dist/index.js";

const plain = (s) => s.replaceAll("\u00A0", " ");

test("normalizePhone accepts common spellings", () => {
  for (const s of ["+998901234567", "998901234567", "901234567",
    "+998 90 123-45-67", "(90) 123 45 67", " 90.123.45.67 "]) {
    assert.equal(normalizePhone(s), "+998901234567", s);
  }
});
test("normalizePhone rejects everything else", () => {
  for (const s of ["", "salom", "12345", "+79001234567", "+99890123456",
    "+9989012345678", "001234567", "90123456a", "+901234567"]) {
    assert.equal(normalizePhone(s), undefined, s);
  }
});
test("formatPhone", () => {
  assert.equal(formatPhone("901234567"), "+998 90 123 45 67");
  assert.equal(formatPhone("x"), undefined);
});
test("formatSom", () => {
  assert.equal(plain(formatSom(1250000)), "1 250 000 so'm");
  assert.equal(plain(formatSom(0)), "0 so'm");
  assert.equal(plain(formatSom(999)), "999 so'm");
  assert.equal(plain(formatSom(-5000)), "-5 000 so'm");
  assert.equal(plain(formatSom(-0.2)), "0 so'm");
  assert.equal(plain(formatSom(1499.6)), "1 500 so'm");
  assert.throws(() => formatSom(NaN), RangeError);
});
test("parseSom", () => {
  const cases = {
    "1 250 000 so'm": 1250000, "1.250.000": 1250000, "1,250,000 som": 1250000,
    "50000": 50000, "50000 so\u2018m": 50000, "150 ming": 150000,
    "150ming so'm": 150000, "1,5 mln": 1500000, "2.25 mlrd": 2250000000,
  };
  for (const [s, n] of Object.entries(cases)) assert.equal(parseSom(s), n, s);
  for (const s of ["", "salom", "-5", "1,5", "12 34", "1.250 mln", "5 dona", "so'm"]) {
    assert.equal(parseSom(s), undefined, s);
  }
});
test("parseSom reads what formatSom writes", () => {
  for (const n of [0, 7, 1000, 1250000, 987654321]) {
    assert.equal(parseSom(formatSom(n)), n);
  }
});
test("formatDate uses Tashkent time", () => {
  // 20:30 UTC on the 28th is already 01:30 on the 29th in Tashkent.
  const d = new Date("2026-12-28T20:30:00Z");
  assert.equal(formatDate(d), "29-dekabr, seshanba");
  assert.equal(formatDate(d, { year: true, time: true }), "2026-yil 29-dekabr, seshanba, 01:30");
  assert.equal(formatDate(d, { weekday: false }), "29-dekabr");
  assert.equal(formatDate(d, { timeZone: "UTC" }), "28-dekabr, dushanba");
  assert.equal(formatDate(new Date("2026-12-28T19:00:00Z"), { time: true }), "29-dekabr, seshanba, 00:00");
});
test("uzPhone works in a real bot", async () => {
  const bot = new Bot("1:x", { botInfo: { id: 1, is_bot: true, first_name: "b", username: "b_bot" } });
  const seen = [];
  bot.filter(uzPhone, (ctx) => { seen.push(ctx.uzPhone); });
  bot.on("message", () => { seen.push("other"); });
  const from = { id: 7, is_bot: false, first_name: "A" };
  const send = (extra) => bot.handleUpdate({ update_id: 1, message: {
    message_id: 1, date: 0, from, chat: { id: 7, type: "private", first_name: "A" }, ...extra } });
  await send({ text: "90 123 45 67" });
  await send({ contact: { phone_number: "998901234567", first_name: "A", user_id: 7 } });
  await send({ contact: { phone_number: "998901234567", first_name: "B", user_id: 8 } });
  await send({ text: "salom" });
  assert.deepEqual(seen, ["+998901234567", "+998901234567", "other", "other"]);
});
