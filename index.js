import TelegramBot from "node-telegram-bot-api";

const TOKEN = "8575527848:AAEFFdIsPQOC3u9orr4v3usequNhBgkcWZ4";

const bot = new TelegramBot(TOKEN, { polling: true });

bot.on("message", async function (msg) {
    const chatId = msg.chat.id;
    const text = msg.text;
    const firstname = msg.chat.first_name;
    const cars = "./cars.webp";

    if (text == "/start") {
        bot.sendMessage(chatId, `Xush kelibsiz, ${firstname}`, {
            reply_markup: {
                keyboard: [
                    [{ text: "Boshlash⭐️" }],
                    [{ text: "Moshinalar🚖" }, { text: "Settings⚙️" }],
                ],
                resize_keyboard: true,
            },
        });
    } else if (text == "Boshlash⭐️") {
        bot.sendPhoto(chatId, cars, {
            caption: `Siz bu yerda xohlagan mashinangiz haqida ma'lumot olishingiz  va harid qilishingiz mumkin!`,
            reply_markup: {
                inline_keyboard: [
                    [
                        { text: "Info", callback_data: "info" },
                    ],
                    [
                        { text: "Price", callback_data: "price" },
                    ]
                ]
            }
        })
    }else if (text == "Moshinalar🚖") {
    const kutingXabari = await bot.sendMessage(chatId, "Iltimos kuting...");
      
        setTimeout(function () {
      bot.deleteMessage(chatId, kutingXabari.message_id);
      bot.sendMessage(chatId, cars, {
        caption: "Bu yerda bizning mashinalar...",
        reply_markup: {
          keyboard: [
            [{ text: "BMW" }, { text: "Mers" }],
            [{ text: "Malibu" }, { text: "Gentra" }],
            [{ text: "Orqaga qaytish⏮️" }],
          ],
        },
      });
    }, 1000);

    }
});
