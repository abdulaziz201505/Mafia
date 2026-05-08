const TelegramBot = require('node-telegram-bot-api');

// Sizning tokeningiz
const token = '8725162746:AAEOrf4l_NvMZa9G2jlKiqCv0dbUe-dGgFc';
const bot = new TelegramBot(token, { polling: true });

// /start buyrug'iga javob
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    // MUHIM: Bu yerga o'zingizning hosting linkini qo'yasiz!
    // Hozircha test uchun shu holicha qoldiring, keyin o'zgartirasiz.
    const webAppUrl = 'https://sizning-github-linkingiz.github.io/mafia-game/';

    const opts = {
        reply_markup: {
            inline_keyboard: [
                [
                    {
                        text: '🤵 True Mafia O\'yiniga Kirish',
                        web_app: { url: webAppUrl }
                    }
                ]
            ]
        }
    };

    bot.sendMessage(chatId, 'Salom, Yangi Mafia! 🕵️‍♂️\n\nQuyidagi tugma orqali o\'yinni boshlang:', opts);
});

// Web App dan ma'lumot kelsa
bot.on('web_app_data', (msg) => {
    const chatId = msg.chat.id;
    const data = msg.web_app_data.data;
    bot.sendMessage(chatId, `📩 Yangi buyurtma qabul qilindi!\nMa'lumotlar: ${data}`);
});

console.log('✅ Bot muvaffaqiyatli ishga tushdi! To\'xtatish uchun Ctrl+C bosing.');