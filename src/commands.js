
const { randomInt } = require("crypto");

const codes = new Map();

module.exports = function registerCommands(bot) {
  bot.command("start", (ctx) => {
    ctx.reply(
      "Welcome! Use /generate to create a temporary verification code for your own app."
    );
  });

  bot.command("generate", (ctx) => {
    const userId = String(ctx.from.id);
    const code = String(randomInt(100000, 1000000));

    codes.set(userId, {
      code,
      expires: Date.now() + 5 * 60 * 1000
    });

    ctx.reply(
      `Your verification code is ${code}. It expires in 5 minutes.`
    );
  });

  bot.command("verify", (ctx) => {
    const userId = String(ctx.from.id);
    const suppliedCode = ctx.match.trim();
    const saved = codes.get(userId);

    if (!saved || Date.now() > saved.expires) {
      codes.delete(userId);
      return ctx.reply("No active code. Generate a new one with /generate.");
    }

    if (saved.code !== suppliedCode) {
      return ctx.reply("Incorrect code. Try again.");
    }

    codes.delete(userId);
    ctx.reply("Verification successful!");
  });
};
