import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

function DummyBarcode({ value = 'MCP2026INV' }) {
  const bars = Array.from({ length: 38 }).map((_, i) => {
    const code = value.charCodeAt(i % value.length) + i * 7;
    const width = (code % 3) + 1;
    return { x: i * 4.5, w: width };
  });

  return (
    <svg viewBox="0 0 175 38" className="w-40 h-9" aria-label={`Barcode ${value}`}>
      {bars.map((b, idx) => (
        <rect key={idx} x={b.x} y={0} width={b.w} height={30} fill="#0F172A" />
      ))}
      <text x="87" y="37" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#334155">
        {value}
      </text>
    </svg>
  );
}

function DummyInvoiceQR({ value = 'MCP' }) {
  // Deterministic 7x7 mini QR pattern
  const cells = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const isCorner =
        (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const hash = (value.charCodeAt((r * 7 + c) % value.length) + r * 3 + c * 5) % 2 === 0;
      if (isCorner || hash) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg viewBox="0 0 70 70" className="w-16 h-16 border border-slate-200 rounded-lg p-1 bg-white" aria-label="Invoice verification QR code">
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.c * 10}
          y={cell.r * 10}
          width={9}
          height={9}
          rx={1}
          fill="#0F172A"
        />
      ))}
    </svg>
  );
}

export function Receipt({ order }) {
  if (!order) return null;

  const {
    orderId,
    invoiceNo,
    txId,
    createdAt,
    customer,
    paymentMethod,
    items,
    bill,
    pharmacistName,
    rxVerified,
  } = order;

  const formattedDate = new Date(createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="print-container bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 max-w-4xl mx-auto text-slate-900">
      {/* Pharmacy Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b-2 border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl">
              +
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-slate-900 leading-tight">
                Nazeer Pharmacy
              </h1>
              <p className="text-xs text-slate-500">
                42 HealthTech Plaza, MG Road, Bengaluru - 560001
              </p>
            </div>
          </div>
          <div className="mt-2.5 text-xs text-slate-600 space-y-0.5">
            <p>
              <strong>GSTIN:</strong> 29AABCM1234F1Z5 &nbsp;|&nbsp;{' '}
              <strong>DL No.:</strong> KA-BLR-2024-88412 / 20B-21B
            </p>
            <p>
              <strong>Helpline:</strong> +91 80 4123 9900 &nbsp;|&nbsp;{' '}
              <strong>Email:</strong> care@nazeerpharmacy.demo
            </p>
          </div>
        </div>

        <div className="sm:text-right space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            Tax Invoice (GST)
          </span>
          <p className="text-sm font-bold text-slate-900 mt-1">Invoice #: {invoiceNo}</p>
          <p className="text-xs text-slate-600">Order ID: {orderId}</p>
          <p className="text-xs text-slate-600">Date: {formattedDate}</p>
        </div>
      </div>

      {/* Patient & Doctor Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-slate-200 text-xs">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
          <p className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
            Patient / Customer Details
          </p>
          <p className="text-sm font-bold text-slate-900">{customer?.name || 'Walk-in Customer'}</p>
          <p className="text-slate-600">
            Phone: {customer?.phone || 'N/A'} &nbsp;|&nbsp; Age: {customer?.age || 'N/A'} yrs
          </p>
          {customer?.notes && <p className="text-slate-500">Note: {customer.notes}</p>}
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
          <p className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
            Prescriber &amp; Compliance
          </p>
          <p className="text-sm font-bold text-slate-900">
            Dr. {customer?.doctorName || 'Self / OTC Counter'}
          </p>
          <p className="text-slate-600">
            Rx Ref #: {customer?.prescriptionNumber || 'N/A'}
          </p>
          {bill?.hasRxItems && (
            <p className="inline-flex items-center gap-1 text-emerald-700 font-semibold mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {rxVerified ? 'Rx Verified by Pharmacist' : 'Rx Checked'}
            </p>
          )}
        </div>
      </div>

      {/* Itemised Table */}
      <div className="py-5 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b-2 border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
              <th className="py-2.5 pr-2">#</th>
              <th className="py-2.5 pr-3">Medicine &amp; Salt</th>
              <th className="py-2.5 pr-2">Batch / Exp</th>
              <th className="py-2.5 pr-2 text-center">Qty</th>
              <th className="py-2.5 pr-2 text-right">MRP</th>
              <th className="py-2.5 pr-2 text-right">Rate</th>
              <th className="py-2.5 pr-2 text-right">GST</th>
              <th className="py-2.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item, idx) => {
              const lineSelling = item.price * item.quantity;
              const lineGst = +(lineSelling * ((item.gstPercent || 5) / 100)).toFixed(2);
              const lineTotal = lineSelling + lineGst;
              return (
                <tr key={item.id}>
                  <td className="py-3 pr-2 text-slate-500">{idx + 1}</td>
                  <td className="py-3 pr-3">
                    <p className="font-bold text-slate-900">
                      {item.name}{' '}
                      {item.prescriptionRequired && (
                        <span className="ml-1 px-1 py-0.5 rounded bg-red-50 text-red-600 text-[9px] font-bold border border-red-200">
                          Rx
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {item.generic} · {item.packSize}
                    </p>
                  </td>
                  <td className="py-3 pr-2 text-[11px] text-slate-600 whitespace-nowrap">
                    <div>{item.batchNo || 'B24-01'}</div>
                    <div className="text-slate-400">Exp: {item.expiryDate || '10/2027'}</div>
                  </td>
                  <td className="py-3 pr-2 text-center font-semibold">{item.quantity}</td>
                  <td className="py-3 pr-2 text-right text-slate-400 line-through">
                    {formatCurrency(item.mrp)}
                  </td>
                  <td className="py-3 pr-2 text-right font-medium">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="py-3 pr-2 text-right text-slate-600">
                    {item.gstPercent}% ({formatCurrency(lineGst)})
                  </td>
                  <td className="py-3 text-right font-bold text-slate-900">
                    {formatCurrency(lineTotal)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Totals + Payment Summary */}
      <div className="print-break-inside-avoid grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t-2 border-slate-200">
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1">
            <p className="font-bold text-emerald-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Payment &amp; Settlement
            </p>
            <p className="text-slate-700">
              Method: <strong>{paymentMethod}</strong> &nbsp;|&nbsp; Status:{' '}
              <strong className="text-emerald-700">PAID</strong>
            </p>
            <p className="text-slate-600">Transaction ID: {txId}</p>
            <p className="text-slate-600">
              Dispensed By: <strong>{pharmacistName || 'Licensed Pharmacist'}</strong>
            </p>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <DummyInvoiceQR value={invoiceNo} />
            <div>
              <DummyBarcode value={orderId} />
              <p className="text-[11px] text-slate-500 mt-1">
                Scan QR/Barcode for digital invoice verification
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Total MRP Value</span>
            <span>{formatCurrency(bill.mrpTotal)}</span>
          </div>
          <div className="flex justify-between text-emerald-700 font-medium">
            <span>Catalogue Discount Savings</span>
            <span>−{formatCurrency(bill.productSavings)}</span>
          </div>
          <div className="flex justify-between text-slate-700 font-medium">
            <span>Taxable Subtotal</span>
            <span>{formatCurrency(bill.subtotal)}</span>
          </div>
          {bill.couponDiscount > 0 && (
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Coupon Discount ({bill.appliedCoupon?.code})</span>
              <span>−{formatCurrency(bill.couponDiscount)}</span>
            </div>
          )}
          {bill.gst5Amount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>GST @ 5% (CGST 2.5% + SGST 2.5%)</span>
              <span>{formatCurrency(bill.gst5Amount)}</span>
            </div>
          )}
          {bill.gst12Amount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>GST @ 12% (CGST 6% + SGST 6%)</span>
              <span>{formatCurrency(bill.gst12Amount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Delivery / Handling Fee</span>
            <span>{bill.deliveryFee === 0 ? 'FREE' : formatCurrency(bill.deliveryFee)}</span>
          </div>
          <div className="pt-2.5 border-t border-slate-300 flex justify-between text-base font-display font-bold text-slate-900">
            <span>Grand Total Paid</span>
            <span className="text-emerald-700">{formatCurrency(bill.grandTotal)}</span>
          </div>
          {bill.totalSavings > 0 && (
            <p className="text-[11px] font-semibold text-emerald-700 text-right">
              You saved {formatCurrency(bill.totalSavings)} on this order!
            </p>
          )}
        </div>
      </div>

      {/* Thank You + Disclaimer */}
      <div className="mt-6 pt-4 border-t border-slate-200 text-center space-y-1">
        <p className="font-display font-semibold text-sm text-slate-800">
          Thank you for choosing Nazeer Pharmacy — Wishing you speedy recovery &amp; good health!
        </p>
        <p className="text-[11px] text-slate-500">
          Note: Medicines once dispensed cannot be returned without intact batch seal. This is a
          demo invoice generated from static dummy data and is not a legal tax document or medical advice.
        </p>
      </div>
    </div>
  );
}

export default Receipt;
