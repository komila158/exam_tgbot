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
    } else if (data == "Info") {
        bot.answerCallbackQuery(query.id, { text: "Infoo!" })
        bot.sendMessage(chatId, "Bu yerda BMW haqida ma'lumot olasiz");
    }else if(data == "Price"){
        bot.answerCallbackQuery(query.id, { text: "Price!!" })
        bot.sendMessage(chatId, "Bu yerda BMW haqida ma'lumot olasiz");
    }
});
