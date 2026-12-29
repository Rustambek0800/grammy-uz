# grammy-uz

[![Test](https://github.com/Rustambek0800/grammy-uz/actions/workflows/test.yml/badge.svg)](https://github.com/Rustambek0800/grammy-uz/actions/workflows/test.yml)

Uzbek helpers for [grammY](https://grammy.dev) bots: `+998` phone numbers, so'm amounts and dates.

*O'zbekcha botlar uchun grammY plagini: telefon raqami, so'm va sana.*

## Install

```sh
npm install github:Rustambek0800/grammy-uz
```

Try it in Telegram: [@grammy_uz_demo_bot](https://t.me/grammy_uz_demo_bot)

## Phone numbers

```ts
import { Bot } from "grammy";
import { uzPhone } from "grammy-uz";

const bot = new Bot(process.env.BOT_TOKEN!);

// Matches typed numbers and the sender's own shared contact.
bot.filter(uzPhone, (ctx) => ctx.reply(`Raqamingiz: ${ctx.uzPhone}`));

bot.start();
```

A typed number is not verified by Telegram. If you need proof that the number belongs to the user, ask for a contact with `request_contact`.

```ts
import { formatPhone, normalizePhone } from "grammy-uz";

normalizePhone("90 123-45-67"); // "+998901234567"
formatPhone("901234567"); // "+998 90 123 45 67"
normalizePhone("+7 900 123 45 67"); // undefined
```

## Amounts

```ts
import { formatSom, parseSom } from "grammy-uz";

formatSom(1250000); // "1 250 000 so'm"
parseSom("150 ming"); // 150000
parseSom("1,5 mln"); // 1500000
parseSom("salom"); // undefined
```

`formatSom` uses non-breaking spaces, so Telegram does not split an amount across two lines.

## Dates

```ts
import { formatDate } from "grammy-uz";

formatDate(new Date()); // "29-dekabr, seshanba"
formatDate(new Date(), { year: true, time: true }); // "2026-yil 29-dekabr, seshanba, 14:05"
```

Dates use `Asia/Tashkent` time by default. Pass `timeZone` to change it.

## Development

```sh
npm install
npm test
```

This package was written with the help of Claude.

## License

MIT
