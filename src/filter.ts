import type { Context } from "grammy";
import { normalizePhone } from "./phone.js";

/** Context flavor added by {@link uzPhone}. */
export interface UzPhoneFlavor {
  /** The sender's phone number in the `+998XXXXXXXXX` form */
  uzPhone: string;
}

/**
 * Filter for messages with an Uzbek phone number, either typed as text or
 * shared as a contact. Sets `ctx.uzPhone`.
 *
 * A shared contact counts only if it is the sender's own. A typed number is
 * not verified by Telegram, so it can belong to anyone.
 *
 * ```ts
 * bot.filter(uzPhone, (ctx) => ctx.reply(ctx.uzPhone));
 * ```
 */
export function uzPhone<C extends Context>(ctx: C): ctx is C & UzPhoneFlavor {
  const message = ctx.message;
  const contact = message?.contact;
  if (contact && contact.user_id !== message.from.id) return false;
  const phone = normalizePhone(contact?.phone_number ?? message?.text ?? "");
  if (phone === undefined) return false;
  (ctx as C & UzPhoneFlavor).uzPhone = phone;
  return true;
}
