
import { randomInt } from "node:crypto";

const codes = new Map();

export function registerCommands(bot) {
  bot.command("start", (ctx) => {
    return ctx.reply("Welcome! Use /generate for your app's test code.");
  });

  bot.command("generate", (ctx) => {
    const userId = String(ctx.from.id);
    const code = String(randomInt(100000, 1000000));

    codes.set(userId, {
      code,
      expires: Date.now() + 5 * 60 * 1000
    });

    return ctx.reply(
      `Your test code is ${code}. It expires in 5 minutes.`
    );
  });

  bot.command("verify", (ctx) => {
    const userId = String(ctx.from.id);
    const suppliedCode = String(ctx.match ?? "").trim();
    const saved = codes.get(userId);

    if (!saved || Date.now() > saved.expires) {
      codes.delete(userId);
      return ctx.reply("Code expired. Use /generate again.");
    }

    if (saved.code !== suppliedCode) {
      return ctx.reply("Incorrect code.");
    }

    codes.delete(userId);
    return ctx.reply("Verification successful!");
  });
}
