import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Search, ArrowRight, PlusCircle, ShieldCheck } from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export function OrdersHistoryPage() {
  const { orders } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.orderId.toLowerCase().includes(q) ||
        o.invoiceNo.toLowerCase().includes(q) ||
        (o.customer?.name || '').toLowerCase().includes(q) ||
        (o.customer?.phone || '').includes(q)
    );
  }, [orders, query]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Orders &amp; GST Invoices History
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              All completed pharmacy bills saved locally in your browser.
            </p>
          </div>
          <Button onClick={() => navigate('/app')}>
            <PlusCircle className="w-4 h-4" /> New Pharmacy Order
          </Button>
        </div>

        {orders.length > 0 && (
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by invoice #, patient name, or phone..."
              className="w-full h-11 pl-10 pr-4 rounded-2xl border border-slate-200 bg-white text-sm outline-none focus:border-emerald-500"
            />
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-card">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
            <h2 className="font-display font-bold text-xl text-slate-900">
              {orders.length === 0 ? 'No invoices generated yet' : 'No matching orders'}
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Complete a checkout from the medicine catalogue to see itemized GST receipts here.
            </p>
            <Button onClick={() => navigate('/app')}>Go to Catalogue</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((order) => (
              <div
                key={order.orderId}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card hover:shadow-soft transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-base text-slate-900">
                      {order.invoiceNo}
                    </span>
                    <Badge variant="green">{order.paymentMethod}</Badge>
                    {order.bill?.hasRxItems && (
                      <Badge variant="blue">
                        <ShieldCheck className="w-3 h-3" /> Rx Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 font-medium">
                    Patient: {order.customer?.name || 'Walk-in'} ({order.customer?.phone || 'N/A'})
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}{' '}
                    · {order.bill?.itemCount || order.items.length} items · TXN {order.txId}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <p className="font-display font-extrabold text-xl text-emerald-700">
                    {formatCurrency(order.bill?.grandTotal || 0)}
                  </p>
                  <Link to={`/app/receipt/${order.orderId}`}>
                    <Button size="sm" variant="secondary">
                      View / Print Receipt <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default OrdersHistoryPage;
