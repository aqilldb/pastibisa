import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { View, Role, CartItem, Product } from './types';
import { TopBar } from './components/TopBar';
import { NavBar } from './components/NavBar';
import { RoleSelection } from './components/RoleSelection';
import { Catalog } from './screens/Catalog';
import { Dashboard } from './screens/Dashboard';
import { TransactionsView } from './screens/TransactionsView';
import { StockManagement } from './screens/StockManagement';
import { InputStock } from './screens/InputStock';
import { InputMaterial } from './screens/InputMaterial';
import { CartView } from './screens/CartView';
import { ReceiptView } from './screens/ReceiptView';
import { AccountView } from './screens/AccountView';
import { AiChat } from './components/AiChat';
import { api } from './services/api';
import { Transaction } from './types';

export default function App() {
  const [role, setRole] = React.useState<Role>(null);
  const [view, setView] = React.useState<View>('ROLE_SELECTION');
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [products, setProducts] = React.useState<Product[]>([]);
  const [rawMaterials, setRawMaterials] = React.useState<any[]>([]);
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);
  const [profile, setProfile] = React.useState<any>(null);
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const [prodData, txData, matData, profileData] = await Promise.all([
          api.getProducts(),
          api.getTransactions(),
          api.getMaterials(),
          api.getProfile()
        ]);
        setProducts(prodData);
        setTransactions(txData);
        setRawMaterials(matData);
        setProfile(profileData);
      } catch (err) {
        console.error("Failed to load initial data:", err);
      }
    };
    loadData();
  }, []);

  const updateProfile = async (newProfile: any) => {
    try {
      await api.updateProfile(newProfile);
      setProfile(newProfile);
      showToast("Profil berhasil diperbarui!");
    } catch (err) {
      showToast("Gagal memperbarui profil");
    }
  };

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    setView(selectedRole === 'OWNER' ? 'DASHBOARD' : 'POS');
  };

  const addProduct = async (newProduct: Product) => {
    try {
      await api.addProduct(newProduct);
      setProducts(prev => [newProduct, ...prev]);
      showToast(`Produk "${newProduct.name}" berhasil ditambahkan ke menu!`);
    } catch (err) {
      showToast("Gagal menyimpan produk ke database");
    }
  };

  const addMaterial = async (newMaterial: any) => {
    try {
      await api.addMaterial(newMaterial);
      setRawMaterials(prev => [newMaterial, ...prev]);
      showToast(`Bahan "${newMaterial.name}" berhasil ditambahkan!`);
    } catch (err) {
      showToast("Gagal menyimpan bahan baku ke database");
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await api.deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      showToast("Produk berhasil dihapus");
    } catch (err) {
      showToast("Gagal menghapus produk");
    }
  };

  const deleteMaterial = async (id: string) => {
    try {
      await api.deleteMaterial(id);
      setRawMaterials(prev => prev.filter(m => m.id !== id));
      showToast("Bahan baku berhasil dihapus");
    } catch (err) {
      showToast("Gagal menghapus bahan baku");
    }
  };

  const updateStock = async (id: string, newStock: number) => {
    try {
      await api.updateProductStock(id, newStock);
      setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: newStock } : p));
    } catch (err) {
      showToast("Gagal update stok di database");
    }
  };

  const handleCheckout = async () => {
    const totalAmount = Math.round(cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) * 1.1); // with tax
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    const newTx: Transaction = {
      id: `#OK-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      date: `Today, ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} • ${totalItems} items`,
      items: totalItems,
      amount: totalAmount,
      status: 'COMPLETED',
      type: 'sale'
    };

    try {
      await api.createTransaction({ ...newTx, cartItems: cart });
      setTransactions(prev => [{ ...newTx, cartItems: cart }, ...prev]);
      
      // Update local stock from fresh API data (or just local optimistic update)
      setProducts(prev => prev.map(product => {
        const cartItem = cart.find(item => item.id === product.id);
        if (cartItem) {
          return { ...product, stock: Math.max(0, (product.stock || 0) - cartItem.quantity) };
        }
        return product;
      }));

      setView('RECEIPT');
    } catch (err) {
      console.error("Checkout Error:", err);
      showToast(err instanceof Error ? err.message : "Gagal memproses transaksi");
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const handleBack = () => {
    if (view === 'INPUT_STOCK' || view === 'INPUT_MATERIAL') setView('STOCK');
    else if (view === 'TRANSACTIONS') setView('DASHBOARD');
    else if (view === 'CART') setView('POS');
    else if (view === 'RECEIPT') setView('POS');
    else if (view === 'DASHBOARD' || view === 'POS' || view === 'STOCK' || view === 'ACCOUNT') {
      setView('ROLE_SELECTION');
      setRole(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar view={view} role={role} onBack={handleBack} />
      
      <main className="flex-1 pb-20 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {view === 'ROLE_SELECTION' && <RoleSelection onSelect={handleRoleSelect} />}
            {view === 'DASHBOARD' && (
              <Dashboard 
                transactions={transactions}
                onViewAll={() => setView('TRANSACTIONS')} 
              />
            )}
            {view === 'TRANSACTIONS' && <TransactionsView transactions={transactions} />}
            {view === 'STOCK' && (
              <StockManagement 
                materials={rawMaterials} 
                products={products} 
                onAdd={(type) => setView(type === 'products' ? 'INPUT_STOCK' : 'INPUT_MATERIAL')} 
                onUpdateStock={updateStock}
                onDelete={(type, id) => type === 'products' ? deleteProduct(id) : deleteMaterial(id)}
              />
            )}
            {view === 'INPUT_STOCK' && (
              <InputStock 
                onSave={addProduct}
                onCancel={() => setView('STOCK')} 
              />
            )}
            {view === 'INPUT_MATERIAL' && (
              <InputMaterial
                onSave={addMaterial}
                onCancel={() => setView('STOCK')}
              />
            )}
            {view === 'POS' && (
              <Catalog 
                products={products}
                onAdd={addToCart} 
                cartCount={cart.length} 
                onCartOpen={() => setView('CART')} 
              />
            )}
            {view === 'CART' && (
              <CartView 
                items={cart} 
                onRemove={removeFromCart} 
                onCheckout={handleCheckout} 
              />
            )}
            {view === 'RECEIPT' && (
              <ReceiptView 
                items={cart}
                onBack={() => { setView('POS'); clearCart(); }} 
              />
            )}
            {view === 'ACCOUNT' && (
              <AccountView 
                profile={profile}
                onUpdateProfile={updateProfile}
                onLogout={() => { 
                  setRole(null); 
                  setView('ROLE_SELECTION'); 
                }} 
                onSupportClick={() => setIsChatOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <NavBar currentView={view} role={role} onViewChange={setView} />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.95, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-[60] bg-on-surface text-surface px-6 py-4 rounded-2xl shadow-2xl font-bold flex items-center gap-3 min-w-[300px]"
          >
            <span className="material-symbols-outlined text-primary-fixed">check_circle</span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Customer Service */}
      {role && <AiChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />}
    </div>
  );
}
