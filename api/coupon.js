const { getSheetData } = require('./lib/googleSheets');

module.exports = async (req, res) => {
  const { code } = req.query;
  const coupons = await getSheetData('Coupons!A:G');
  const coupon = coupons.find(c => c[0] === code && c[6] === 'TRUE');

  if (!coupon) return res.json({ success: false, message: 'کد تخفیف نامعتبر یا غیرفعال است' });

  const usageLimit = parseInt(coupon[3]);
  const usedCount = parseInt(coupon[4]);
  if (usedCount >= usageLimit) return res.json({ success: false, message: 'ظرفیت استفاده از این کد به پایان رسیده است' });

  const expiry = new Date(coupon[5]);
  if (expiry < new Date()) return res.json({ success: false, message: 'مهلت استفاده از این کد به پایان رسیده است' });

  return res.json({
    success: true,
    coupon: { code: coupon[0], type: coupon[1], value: parseInt(coupon[2]) }
  });
};