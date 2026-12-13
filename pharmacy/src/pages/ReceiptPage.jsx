import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Printer, Download, PlusCircle, FileText, ArrowLeft } from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { Footer } from '../components/Footer';
import { Receipt } from '../components/Receipt';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function ReceiptPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById, clearCart } = useCart();
  const { showToast } = useToast();

  const order = getOrderById(orderId);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    showToast('Select "Save as PDF" in the print dialog to export this A4 invoice.', 'info', 4000);
    setTimeout(() => window.print(), 250);
  };

  const handleNewOrder = () => {
    clearCart();
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-card">
          <div className="flex items-center gap-3">
            <Link
              to="/app/orders"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-700"
            >
              <ArrowLeft className="w-4 h-4" /> Orders History
            </Link>
            <span className="text-slate-300">|</span>
            <span className="text-xs font-bold text-emerald-700">
              {order ? `Invoice ${order.invoiceNo}` : 'Receipt'}
            </span>
          </div>

          {order && (
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" size="sm" onClick={handleDownloadPdf}>
                <Download className="w-4 h-4" /> Download as PDF
              </Button>
              <Button variant="blue" size="sm" onClick={handlePrint}>
                <Printer className="w-4 h-4" /> Print Receipt
              </Button>
              <Button size="sm" onClick={handleNewOrder}>
                <PlusCircle className="w-4 h-4" /> New Order
              </Button>
            </div>
          )}
        </div>

        {order ? (
          <Receipt order={order} />
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-card">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center">
              <FileText className="w-7 h-7" />
            </div>
            <h1 className="font-display font-bold text-xl text-slate-900">
              Receipt Not Found
            </h1>
            <p className="text-sm text-slate-600">
              No saved invoice matched order ID &ldquo;{orderId}&rdquo; in local browser storage.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={() => navigate('/app/orders')}>
                View Orders History
              </Button>
              <Button onClick={() => navigate('/app')}>Back to Catalogue</Button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ReceiptPage;
