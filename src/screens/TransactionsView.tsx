import React from 'react';
import { Transaction } from '../types';
import { cn } from '../lib/utils';
import * as XLSX from 'xlsx';

interface TransactionsViewProps {
  transactions: Transaction[];
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions }) => {
  const exportToExcel = () => {
    // Transform data for excel
    const excelData = transactions.map(tx => ({
      'ID Transaksi': tx.id,
      'Tanggal': tx.date,
      'Jumlah Item': tx.items,
      'Total Amount': tx.amount,
      'Status': tx.status,
      'Tipe': tx.type === 'sale' ? 'Penjualan' : 'Restock'
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Riwayat Transaksi');

    // Download file
    XLSX.writeFile(workbook, `Laporan_Transaksi_${new Date().toLocaleDateString('id-ID')}.xlsx`);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-32">
      <div className="mb-8 px-1">
        <h2 className="font-display text-2xl font-bold text-on-surface">Riwayat Transaksi</h2>
        <p className="text-sm font-medium text-on-surface-variant">Laporan lengkap riwayat penjualan dan pengeluaran.</p>
      </div>

      <div className="space-y-4 mb-12">
        {transactions.map((tx, i) => (
          <div key={i} className="flex flex-col gap-2">
            <button 
              onClick={() => {
                const details = document.getElementById(`details-${i}`);
                if (details) details.classList.toggle('hidden');
              }}
              className="bg-surface-container-lowest p-5 rounded-2xl flex items-center justify-between shadow-sm border border-outline-variant/30 hover:border-primary/30 transition-all group w-full text-left"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    {tx.type === 'sale' ? 'point_of_sale' : 'local_shipping'}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-on-surface text-lg">{tx.id}</p>
                  <p className="text-sm font-medium text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    {tx.date}
                  </p>
                </div>
              </div>
              <div className="text-right flex items-center gap-4">
                <div>
                  <p className={cn(
                    "text-xl font-black font-display",
                    tx.status === 'COMPLETED' ? "text-emerald-600" : "text-primary"
                  )}>
                    {tx.status === 'COMPLETED' ? '+' : '-'}Rp {Math.round(tx.amount).toLocaleString('id-ID')}
                  </p>
                  <div className="flex justify-end mt-1">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider",
                      tx.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-800" : "bg-surface-container-highest text-on-surface-variant"
                    )}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {tx.status}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">expand_more</span>
              </div>
            </button>
            
            {/* Expanded Details */}
            <div id={`details-${i}`} className="hidden bg-surface-container-low/30 rounded-2xl px-6 py-4 border border-outline-variant/20 mx-2 animate-in slide-in-from-top-2 duration-200">
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Detail Pesanan</p>
              <div className="space-y-3">
                {tx.cartItems && tx.cartItems.length > 0 ? (
                  tx.cartItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                      <div className="flex-1 pr-4">
                        <p className="font-bold text-on-surface">{item.name}</p>
                        <p className="text-[11px] font-medium text-on-surface-variant opacity-60">
                          {item.quantity} x Rp {Math.round(item.price).toLocaleString('id-ID')}
                        </p>
                      </div>
                      <p className="font-bold text-on-surface">
                        Rp {Math.round(item.price * item.quantity).toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs font-medium text-on-surface-variant opacity-50 italic">Tidak ada detail item</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Export Button */}
      <div className="mt-8 pt-8 border-t border-outline-variant/30 flex flex-col items-center">
        <button 
          onClick={exportToExcel}
          className="flex items-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg transition-all active:scale-95 group cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">download</span>
          Export to Excel (.xlsx)
        </button>
        <p className="mt-3 text-xs font-bold text-on-surface-variant opacity-60 uppercase tracking-widest">Format: Microsoft Excel Spreadsheet</p>
      </div>
    </div>
  );
};
