const { getSheetData, updateSheetData, findRowIndex } = require('./lib/googleSheets');
const axios = require('axios');

module.exports = async (req, res) => {
  const { Authority, Status, orderId } = req.query;
  if (Status !== 'OK') return res.redirect('/?status=failed');

  try {
    const rowIdx = await findRowIndex('Orders', 0, orderId);
    if (rowIdx === -1) return res.redirect('/?status=not_found');
    
    const orderData = (await getSheetData('Orders!A' + rowIdx + ':M' + rowIdx))[0];
    const amount = parseInt(orderData[9]);

    const verifyRes = await axios.post('https://api.zarinpal.com/pg/v4/payment/verify.json', {
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount: amount * 10,
      authority: Authority
    });

    if (verifyRes.data.data.code === 100 || verifyRes.data.data.code === 101) {
      await updateSheetData('Orders!K' + rowIdx, ['paid']);
      await updateSheetData('Orders!L' + rowIdx, [new Date().toISOString()]);
      
      let deliveryMsg = "";
      // Apple ID Delivery Logic
      if (orderData[4].startsWith('apple-')) {
        const type = orderData[4].split('-')[1]; // exclusive or normal
        const appleIds = await getSheetData('AppleIDs!A:G');
        const availableIdIdx = appleIds.findIndex(row => row[1] === type && row[6] !== 'Used');
        
        if (availableIdIdx !== -1) {
            const appleData = appleIds[availableIdIdx];
            deliveryMsg = "\n\n🍎 مشخصات اپل آی‌دی شما:\nایمیل: " + appleData[2] + "\nپسورد: " + appleData[3] + "\nسوالات امنیتی: " + appleData[4];
            // Mark as Used
            await updateSheetData('AppleIDs!G' + (availableIdIdx + 1), ['Used']);
        } else {
            deliveryMsg = "\n\n⚠️ متاسفانه در حال حاضر اپل آی‌دی موجود نیست. ادمین با شما تماس خواهد گرفت.";
        }
      }

      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const adminId = process.env.ADMIN_CHAT_ID;
      const userMsg = "✅ پرداخت شما تایید شد!\n🆔 سفارش: " + orderId + deliveryMsg;
      
      // If we have chatId, send to user
      if (orderData[12]) {
          await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, { chat_id: orderData[12], text: userMsg });
      }

      // Notification to Admin
      const adminMsg = "💰 پرداخت تایید شد!\n🆔 سفارش: " + orderId + "\n🛠 خدمت: " + orderData[4] + "\n💰 مبلغ: " + amount + " تومان";
      await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, { chat_id: adminId, text: adminMsg });

      return res.redirect('/?status=success&orderId=' + orderId);
    } else {
      return res.redirect('/?status=failed');
    }
  } catch (err) {
    return res.redirect('/?status=error');
  }
};