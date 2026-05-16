import { Product, Transaction } from "../types";

export const api = {
  async getProducts(): Promise<Product[]> {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  },

  async addProduct(product: Product): Promise<void> {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error("Failed to add product");
  },

  async updateProductStock(id: string, stock: number): Promise<void> {
    // This is handled by createTransaction in the backend now, but keeping for direct stock edits if needed
    const res = await fetch(`/api/products/${id}/stock`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock }),
    });
    if (!res.ok) throw new Error("Failed to update stock");
  },

  async getTransactions(): Promise<Transaction[]> {
    const res = await fetch("/api/transactions");
    if (!res.ok) throw new Error("Failed to fetch transactions");
    return res.json();
  },

  async createTransaction(transaction: Transaction & { cartItems: any[] }): Promise<void> {
    const res = await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transaction),
    });
    if (!res.ok) throw new Error("Failed to create transaction");
  },

  async getMaterials(): Promise<any[]> {
    const res = await fetch("/api/materials");
    if (!res.ok) throw new Error("Failed to fetch materials");
    return res.json();
  },

  async addMaterial(material: any): Promise<void> {
    const res = await fetch("/api/materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(material),
    });
    if (!res.ok) throw new Error("Failed to add material");
  },

  async deleteProduct(id: string): Promise<void> {
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete product");
  },

  async deleteMaterial(id: string): Promise<void> {
    const res = await fetch(`/api/materials/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete material");
  },
  
  async getProfile(): Promise<any> {
    const res = await fetch("/api/profile");
    if (!res.ok) throw new Error("Failed to fetch profile");
    return res.json();
  },

  async updateProfile(profile: any): Promise<void> {
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    if (!res.ok) throw new Error("Failed to update profile");
  }
};
