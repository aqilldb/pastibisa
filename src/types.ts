export type Role = 'OWNER' | 'CASHIER' | null;

export type View = 
  | 'ROLE_SELECTION'
  | 'DASHBOARD' // Owner: Activities
  | 'TRANSACTIONS' // Owner: All History
  | 'STOCK'     // Owner: Management
  | 'INPUT_STOCK' // Owner: Form
  | 'INPUT_MATERIAL' // Owner: Form
  | 'POS'       // Cashier: Catalog
  | 'CART'      // Cashier: Checkout
  | 'RECEIPT'   // Cashier: Success
  | 'ACCOUNT';  // Shared Profile

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock?: number;
  unit?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Transaction {
  id: string;
  date: string;
  items: number;
  amount: number;
  status: 'COMPLETED' | 'OUTFLOW';
  type: 'sale' | 'restock';
  cartItems?: any[];
}
