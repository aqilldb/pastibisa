import React, { useState } from 'react';
import { cn } from '../lib/utils';

interface InputMaterialProps {
  onSave: (m: any) => void;
  onCancel: () => void;
}

export const InputMaterial: React.FC<InputMaterialProps> = ({ onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('Bahan Baku');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newMaterial = {
      id: 'm' + Math.random().toString(36).substring(2, 9),
      name,
      quantity,
      status: 'Stok Aman',
      category,
      image: ''
    };
    onSave(newMaterial);
    onCancel();
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pt-6 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="font-display text-3xl font-bold text-primary mb-2">Tambah Bahan Baku</h2>
        <p className="font-medium text-on-surface-variant">Tambahkan data stok bahan baku baru.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant/30">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-on-surface-variant px-1 uppercase tracking-wider">Nama Bahan</label>
          <input 
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-14 px-4 bg-surface rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary font-medium text-on-surface outline-none"
            placeholder="Contoh: Tepung Terigu Protein Tinggi"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-on-surface-variant px-1 uppercase tracking-wider">Jumlah / Stok Saat Ini</label>
          <input 
            type="text"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full h-14 px-4 bg-surface rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary font-medium text-on-surface outline-none"
            placeholder="Contoh: 250 kg"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-on-surface-variant px-1 uppercase tracking-wider">Kategori</label>
          <input 
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-14 px-4 bg-surface rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary font-medium text-on-surface outline-none"
            placeholder="Contoh: Bahan Baku • Bogasari"
          />
        </div>

        <div className="pt-4 flex gap-3">
          <button 
            type="button" 
            onClick={onCancel}
            className="flex-1 py-4 bg-surface border border-outline-variant text-on-surface-variant font-bold rounded-xl hover:bg-surface-container-low transition-colors active:scale-95"
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="flex-[2] py-4 bg-primary text-on-primary font-bold rounded-xl shadow-lg hover:bg-primary-container transition-all active:scale-95"
          >
            Simpan Bahan Baku
          </button>
        </div>
      </form>
    </div>
  );
};
