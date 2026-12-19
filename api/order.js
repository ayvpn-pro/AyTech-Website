const { appendSheetData } = require('./lib/googleSheets');
const axios = require('axios');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const { serviceId, phone, username, deposit, description, coupon, tgData } = req.body;

  const orderId = 'ORD-' + Date.now();
  const amount = parseInt(deposit);

  // If 100% coupon (amount 0), directly success
  if (amount === 0) {
      await appendSheetData('Orders!A:M', [orderId, 'Guest', phone, username, serviceId, description, deposit, coupon || '', 0, 0, 'paid', new Date().toISOString(), '']);
      return res.json({ success: true, orderId });
  }

  // ZarinPal Request
  try {
    const zpRes = await axios.post('https://api.zarinpal.com/pg/v4/payment/request.json', {
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount: amount * 10, // To Rial
      description: 'سفارش ' + serviceId + ' در آی‌تک',
      callback_url: 'https://' + req.headers.host + '/api/verify?orderId=' + orderId,
      metadata: { mobile: phone }
    });

    if (zpRes.data.data.code === 100) {
      // Temporarily save order with pending status
      await appendSheetData('Orders!A:M', [orderId, 'Guest', phone, username, serviceId, description, deposit, coupon || '', 0, deposit, 'pending', '', '']);
      return res.json({ success: true, paymentUrl: 'https://www.zarinpal.com/pg/StartPay/' + zpRes.data.data.authority });
    } else {
      return res.json({ success: false, message: 'خطا در اتصال به درگاه زرین‌پال' });
    }
  } catch (err) {
    return res.json({ success: false, message: 'خطای سیستمی' });
  }
};