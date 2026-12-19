const { getSheetData, appendSheetData, findRowIndex, updateSheetData } = require('./lib/googleSheets');
const axios = require('axios');

const botToken = process.env.TELEGRAM_BOT_TOKEN;
const apiUrl = `https://api.telegram.org/bot${botToken}`;
const WEBAPP_URL = process.env.WEBAPP_URL || "https://" + (process.env.VERCEL_URL || "aytech.vercel.app");

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const { message } = req.body;
  if (!message || !message.text) return res.send('OK');

  const chatId = message.chat.id;
  const text = message.text;

  if (text === '/start') {
    // Register user if not exists
    const rowIdx = await findRowIndex('Users', 5, chatId.toString());
    if (rowIdx === -1) {
      await appendSheetData('Users!A:F', [Date.now(), '', message.from.username || '', message.from.first_name || '', message.from.last_name || '', chatId.toString()]);
    }

    await axios.post(`${apiUrl}/sendMessage`, {
      chat_id: chatId,
      text: "سلام " + message.from.first_name + " عزیز به آی‌تک خوش آمدید! 🌹\n\nدر اینجا می‌توانید خدمات تخصصی دیجیتال را سفارش دهید یا اپل آی‌دی خریداری کنید.",
      reply_markup: {
        inline_keyboard: [[
          { text: "🚀 باز کردن مینی‌اپ آی‌تک", web_app: { url: WEBAPP_URL } }
        ]]
      }
    });
  }

  res.send('OK');
};