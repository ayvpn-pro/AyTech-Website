const { getSheetData } = require('./lib/googleSheets');
const crypto = require('crypto');

module.exports = async (req, res) => {
  const { tgData } = req.query;
  if (!tgData) return res.json({ success: false, message: 'دسترسی غیرمجاز' });

  // Basic validation of tgData (In production, verify hash with BOT_TOKEN)
  const urlParams = new URLSearchParams(tgData);
  const userRaw = urlParams.get('user');
  if (!userRaw) return res.json({ success: false, message: 'کاربر شناسایی نشد' });

  const tgUser = JSON.parse(userRaw);
  const chatId = tgUser.id.toString();

  try {
    const allUsers = await getSheetData('Users!A:F');
    const user = allUsers.find(u => u[5] === chatId);
    
    const allOrders = await getSheetData('Orders!A:M');
    const userOrders = allOrders.filter(o => o[12] === chatId || (user && o[2] === user[1])).map(o => ({
      orderId: o[0],
      service: o[4],
      status: o[10],
      paid_at: o[11]
    }));

    if (user) {
      return res.json({ success: true, user: { first_name: user[3], phone: user[1] }, orders: userOrders });
    } else {
      return res.json({ success: true, user: { first_name: tgUser.first_name, phone: '' }, orders: userOrders });
    }
  } catch (err) {
    return res.json({ success: false, message: 'خطا در بارگذاری اطلاعات' });
  }
};