import React from 'react';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface StockManagementProps {
  materials: any[];
  products: Product[];
  onAdd: (type: 'products' | 'materials') => void;
  onUpdateStock: (id: string, newStock: number) => void;
  onDelete: (type: 'products' | 'materials', id: string) => void;
}

const StockItem = ({ name, category, quantity, image, status, onUpdate, onDelete, showControls }: any) => {
  return (
    <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant flex items-center justify-between hover:bg-surface-container transition-all group">
      <div className="flex items-center gap-4 md:gap-6">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container-high flex-shrink-0">
          <img src={image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={name} />
        </div>
        <div>
          <h3 className="font-display font-bold text-lg text-on-surface mb-0.5">{name}</h3>
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{category}</p>
        </div>
      </div>
      <div className="text-right flex items-center gap-3 md:gap-4">
        <div className="hidden sm:block">
          <p className={cn(
            "font-display text-2xl font-bold",
            (status === 'Segera Reorder' || status === 'Stok Menipis') ? 'text-error' : 'text-primary'
          )}>
            {quantity}
          </p>
          <span className={cn(
            "text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap",
            (status === 'Segera Reorder' || status === 'Stok Menipis') ? 'bg-error-container text-on-error-container' : 'bg-surface-container-high text-on-surface-variant'
          )}>
            {status}
          </span>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          {showControls && (
            <div className="flex flex-col gap-1">
              <button 
                type="button"
                onClick={() => onUpdate(Number(quantity) + 1)}
                className="w-10 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all active:scale-90"
              >
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
              <button 
                type="button"
                onClick={() => onUpdate(Math.max(0, Number(quantity) - 1))}
                className="w-10 h-8 rounded-lg bg-surface-container-high text-on-surface-variant flex items-center justify-center hover:bg-error/10 hover:text-error transition-all active:scale-90"
              >
                <span className="material-symbols-outlined text-sm">remove</span>
              </button>
            </div>
          )}

          <button 
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete();
            }}
            className="w-12 h-12 rounded-xl bg-error/10 text-error flex items-center justify-center hover:bg-error hover:text-on-error transition-all active:scale-90 shadow-sm"
          >
            <span className="material-symbols-outlined text-2xl">delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ tab, onAdd }: any) => (
  <div className="py-20 flex flex-col items-center justify-center text-on-surface-variant opacity-50 bg-surface-container-lowest rounded-2xl border border-dashed border-outline-variant cursor-pointer hover:opacity-100 transition-opacity" onClick={onAdd}>
    <span className="material-symbols-outlined text-6xl mb-2">add_box</span>
    <p className="font-bold text-center px-4">Daftar {tab} Kosong</p>
    <p className="text-xs">Klik untuk menambah baru</p>
  </div>
);

export const StockManagement: React.FC<StockManagementProps> = ({ materials, products, onAdd, onUpdateStock, onDelete }) => {
  const [activeTab, setActiveTab] = React.useState<'products' | 'materials'>('products');
  const [search, setSearch] = React.useState('');
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );
  
  const filteredMaterials = materials.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-6 pt-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      <div className="mb-6">
        <h2 className="font-display text-3xl font-bold text-on-surface mb-2">Manajemen Stok</h2>
        <p className="text-sm font-medium text-on-surface-variant mb-6">Kelola ketersediaan produk dan bahan baku.</p>
        
        <div className="flex bg-surface-container-low p-1 rounded-xl w-full max-w-sm mb-6">
          <button 
            onClick={() => setActiveTab('products')}
            className={cn(
              "flex-1 py-3 text-xs font-bold rounded-lg transition-all",
              activeTab === 'products' ? "bg-white shadow-sm text-primary" : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            Produk Jadi
          </button>
          <button 
            onClick={() => setActiveTab('materials')}
            className={cn(
              "flex-1 py-3 text-xs font-bold rounded-lg transition-all",
              activeTab === 'materials' ? "bg-white shadow-sm text-primary" : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            Bahan Baku
          </button>
        </div>

        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-2xl border-none bg-surface-container-low focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-on-surface-variant font-medium"
            placeholder={activeTab === 'products' ? "Cari produk..." : "Cari bahan baku..."}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-primary p-5 rounded-2xl text-on-primary shadow-md flex flex-col justify-between h-32">
          <span className="font-bold text-sm opacity-80 uppercase tracking-widest">Total Jenis</span>
          <span className="font-display text-4xl font-bold">
            {activeTab === 'products' ? products.length : materials.length}
          </span>
        </div>
        <div className="bg-surface-container-high p-5 rounded-2xl text-on-surface shadow-sm flex flex-col justify-between h-32 border border-outline-variant/20">
          <span className="font-bold text-sm text-on-surface-variant uppercase tracking-widest">Stok Menipis</span>
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-bold text-error">
              {activeTab === 'products' 
                ? products.filter(p => (p.stock || 0) < 10).length 
                : materials.filter(m => m.status === 'Stok Menipis' || m.status === 'Segera Reorder').length}
            </span>
            <span className="material-symbols-outlined text-error text-3xl">warning</span>
          </div>
        </div>
        <div className="bg-surface-container-high p-5 rounded-2xl text-on-surface shadow-sm flex flex-col justify-between h-32 border border-outline-variant/20">
          <span className="font-bold text-sm text-on-surface-variant uppercase tracking-widest">Update Terakhir</span>
          <span className="font-bold text-sm text-on-surface">Hari ini, 08:30</span>
        </div>
      </div>

      <div className="space-y-4">
        {activeTab === 'products' ? (
          filteredProducts.length === 0 ? (
            <EmptyState tab="produk" onAdd={() => onAdd('products')} />
          ) : (
            filteredProducts.map(product => (
              <StockItem 
                key={product.id}
                name={product.name}
                category={product.category}
                quantity={product.stock || 0}
                image={product.image}
                status={(product.stock || 0) < 10 ? 'Stok Menipis' : 'Stok Aman'}
                onUpdate={(newVal: number) => onUpdateStock(product.id, newVal)}
                onDelete={() => onDelete('products', product.id)}
                showControls={true}
              />
            ))
          )
        ) : (
          filteredMaterials.length === 0 ? (
            <EmptyState tab="bahan baku" onAdd={() => onAdd('materials')} />
          ) : (
            filteredMaterials.map(material => (
              <StockItem 
                key={material.id}
                name={material.name}
                category={material.category}
                quantity={material.quantity}
                image={material.image}
                status={material.status}
                onDelete={() => onDelete('materials', material.id)}
                showControls={false}
              />
            ))
          )
        )}
      </div>

      <button 
        type="button"
        onClick={() => onAdd(activeTab)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-xl flex items-center justify-center hover:bg-primary-container transition-all active:scale-95 z-50"
      >
        <span className="material-symbols-outlined text-4xl">add</span>
      </button>
    </div>
  );
};


