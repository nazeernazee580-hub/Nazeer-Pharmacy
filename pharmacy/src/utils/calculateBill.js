import { DUMMY_COUPONS } from '../data/landingData';

/**
 * Calculates pharmacy invoice totals including:
 * - MRP total & built-in product savings
 * - Itemized GST breakdown (5% vs 12% based on item.gstPercent)
 * - Coupon discount (HEALTH10, WELCOME5, FIRST50)
 * - Delivery / handling fee (Free >= ₹499, else ₹40)
 */
export function calculateBill(items = [], couponCode = '') {
  let mrpTotal = 0;
  let subtotal = 0;
  let gst5Base = 0;
  let gst5Amount = 0;
  let gst12Base = 0;
  let gst12Amount = 0;

  for (const item of items) {
    const qty = Number(item.quantity) || 1;
    const unitPrice = Number(item.price) || 0;
    const unitMrp = Number(item.mrp) || unitPrice;
    const lineTotal = unitPrice * qty;
    const gstRate = Number(item.gstPercent) === 12 ? 12 : 5;

    mrpTotal += unitMrp * qty;
    subtotal += lineTotal;

    // GST calculated on discounted selling value
    const lineGst = +(lineTotal * (gstRate / 100)).toFixed(2);
    if (gstRate === 12) {
      gst12Base += lineTotal;
      gst12Amount += lineGst;
    } else {
      gst5Base += lineTotal;
      gst5Amount += lineGst;
    }
  }

  const productSavings = Math.max(0, +(mrpTotal - subtotal).toFixed(2));
  const totalGst = +(gst5Amount + gst12Amount).toFixed(2);

  let couponDiscount = 0;
  let appliedCoupon = null;
  const cleanCode = (couponCode || '').trim().toUpperCase();

  if (cleanCode && subtotal > 0) {
    const found = DUMMY_COUPONS.find((c) => c.code === cleanCode);
    if (found && subtotal >= found.minSubtotal) {
      appliedCoupon = found;
      if (found.type === 'percent') {
        couponDiscount = Math.min(found.maxDiscount, +((subtotal * found.value) / 100).toFixed(2));
      } else {
        couponDiscount = Math.min(subtotal, found.value);
      }
    }
  }

  const deliveryFee = items.length === 0 ? 0 : subtotal >= 499 ? 0 : 40;
  const grandTotal = Math.max(
    0,
    +(subtotal - couponDiscount + totalGst + deliveryFee).toFixed(2)
  );

  const hasRxItems = items.some((i) => Boolean(i.prescriptionRequired));

  return {
    itemCount: items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0),
    mrpTotal: +mrpTotal.toFixed(2),
    subtotal: +subtotal.toFixed(2),
    productSavings,
    couponDiscount,
    appliedCoupon,
    gst5Base: +gst5Base.toFixed(2),
    gst5Amount: +gst5Amount.toFixed(2),
    gst12Base: +gst12Base.toFixed(2),
    gst12Amount: +gst12Amount.toFixed(2),
    totalGst,
    deliveryFee,
    grandTotal,
    hasRxItems,
    totalSavings: +(productSavings + couponDiscount).toFixed(2),
  };
}

export default calculateBill;
