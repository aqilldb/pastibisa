import { Transaction } from '../types';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  onViewAll: () => void;
  transactions: Transaction[];
}

export const Dashboard: React.FC<DashboardProps> = ({ onViewAll, transactions }) => {
  const totalIncome = transactions
    .filter(tx => tx.type === 'sale')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const totalExpenses = transactions
    .filter(tx => tx.type === 'restock' || tx.status === 'OUTFLOW')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const productsSold = transactions
    .filter(tx => tx.type === 'sale')
    .reduce((acc, tx) => acc + (tx.items || 0), 0);

  // Mock chart data for last 7 days (all 0 except today)
  const chartData = [
    { day: 'Mon', revenue: 0 },
    { day: 'Tue', revenue: 0 },
    { day: 'Wed', revenue: 0 },
    { day: 'Thu', revenue: 0 },
    { day: 'Fri', revenue: 0 },
    { day: 'Sat', revenue: 0 },
    { day: 'Sun', revenue: totalIncome }, // Current day simplified
  ];

  return (
    <div className="px-6 pt-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/30 relative overflow-hidden group">
          <div className="relative z-10 transition-transform group-hover:translate-x-1">
            <p className="text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Total Income</p>
            <h2 className="font-display text-3xl font-bold text-primary">Rp {Math.round(totalIncome).toLocaleString('id-ID')}</h2>
            <div className="flex items-center mt-2 text-emerald-600 gap-1 text-xs font-bold">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>New Dashboard</span>
            </div>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-primary/5 text-9xl rotate-12 transition-transform group-hover:rotate-0">payments</span>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/30 relative overflow-hidden group">
          <div className="relative z-10 transition-transform group-hover:translate-x-1">
            <p className="text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Total Expenses</p>
            <h2 className="font-display text-3xl font-bold text-on-surface">Rp {Math.round(totalExpenses).toLocaleString('id-ID')}</h2>
            <div className="flex items-center mt-2 text-primary gap-1 text-xs font-bold">
              <span className="material-symbols-outlined text-sm">shopping_cart_checkout</span>
              <span>Expenses Tracked</span>
            </div>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-on-surface/5 text-9xl rotate-12 transition-transform group-hover:rotate-0">shopping_cart_checkout</span>
        </div>

        <div className="bg-primary text-on-primary p-6 rounded-2xl shadow-md relative overflow-hidden group">
          <div className="relative z-10 transition-transform group-hover:translate-x-1">
            <p className="text-xs font-bold text-primary-fixed mb-1 uppercase tracking-wider">Products Sold</p>
            <h2 className="font-display text-3xl font-bold">{productsSold.toLocaleString('id-ID')} items</h2>
            <div className="flex items-center mt-2 text-primary-fixed-dim gap-1 text-xs font-bold">
              <span className="material-symbols-outlined text-sm">breakfast_dining</span>
              <span>Ready for orders</span>
            </div>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-on-primary/10 text-9xl rotate-12 transition-transform group-hover:rotate-0">inventory_2</span>
        </div>
      </div>

      <section className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/30 mb-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="font-display text-xl font-bold text-on-surface">Weekly Sales Data</h3>
            <p className="text-xs font-medium text-on-surface-variant">Real-time revenue performance</p>
          </div>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0dfde" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#564241', fontSize: 12, fontWeight: 600 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#564241', fontSize: 10 }}
                tickFormatter={(val) => val === 0 ? '0' : `${val/1000}K`}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(110, 27, 29, 0.05)' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(74,63,63,0.1)' }}
                formatter={(val: number) => [`Rp ${val.toLocaleString('id-ID')}`, 'Revenue']}
              />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.revenue > 0 ? '#6e1b1d' : '#f0dfde'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="pb-32">
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-display text-xl font-bold text-on-surface">Recent Transactions</h3>
          <button 
            onClick={onViewAll}
            className="text-sm font-bold text-primary hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-on-surface-variant opacity-40">
              <span className="material-symbols-outlined text-6xl mb-2">history</span>
              <p className="font-bold">Belum ada transaksi</p>
            </div>
          ) : (
            transactions.slice(0, 5).map((tx, i) => (
              <div 
                key={i}
                className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between shadow-sm border border-outline-variant/20 hover:border-primary/20 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">{tx.type === 'sale' ? 'point_of_sale' : 'local_shipping'}</span>
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{tx.id}</p>
                    <p className="text-xs font-medium text-on-surface-variant">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "font-bold",
                    tx.status === 'COMPLETED' ? "text-emerald-600" : "text-primary"
                  )}>
                    {tx.status === 'COMPLETED' ? '+' : '-'}Rp {Math.round(tx.amount).toLocaleString('id-ID')}
                  </p>
                  <span className={cn(
                    "inline-block px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase",
                    tx.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-800" : "bg-surface-container-highest text-on-surface-variant"
                  )}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
