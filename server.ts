import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;

// Simple JSON Database System
const isProd = process.env.NODE_ENV === "production";
const dbPath = isProd 
  ? path.resolve("/tmp", "db.json") 
  : path.resolve(process.cwd(), "db.json");

interface DBStructure {
  products: any[];
  materials: any[];
  transactions: any[];
  settings: Record<string, any>;
}

const initialData: DBStructure = {
  products: [
    { id: '1', name: 'Roti Bakar Cokelat', price: 15000, category: 'Manis', image: 'https://images.unsplash.com/photo-1586444248902-2f64ed010149?w=800&q=80', stock: 50, unit: 'porsi', description: 'Roti bakar klasik dengan isian cokelat melimpah' },
    { id: '2', name: 'Roti Bakar Keju', price: 18000, category: 'Asin', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80', stock: 40, unit: 'porsi', description: 'Gurihnya keju cheddar pilihan' }
  ],
  materials: [],
  transactions: [],
  settings: {
    profile: {
      email: 'info@rotibakaroke.com',
      phone: '+62 812 3456 7890',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuC-t0tGmqNwDrbBsjfSiytrDsUIojBQoQxVq2gTGJUQHuyXAY3YOCRadWM4eafvuI2w8TdJXmGu7Yjv-o5eElGKlCMRZs7-VklUweO4APLN_OdHoUGtFnDFLaL4Lp70PvPU-_it6RqR6VssdsM9k4p2k0eskFORuanZ4tk74C_dvs14DGjPYQmaDw5mM9VzKUnjcCupvxHROc6C__V77koCZ_P2v1bMQTlv4vyhMcL2UDZZUdw-CmjG2B2K_rfI3kMtfLzEYMpco'
    }
  }
};

function readDB(): DBStructure {
  try {
    if (!fs.existsSync(dbPath)) {
      fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
      return initialData;
    }
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error("[DB] Read error:", err);
    return initialData;
  }
}

function writeDB(data: DBStructure) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("[DB] Write error:", err);
  }
}

async function startServer() {
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API Routes
  app.get("/api/profile", (req, res) => {
    const db = readDB();
    res.json(db.settings.profile);
  });

  app.put("/api/profile", (req, res) => {
    const db = readDB();
    db.settings.profile = req.body;
    writeDB(db);
    res.json({ success: true });
  });
  
  app.get("/api/products", (req, res) => {
    const db = readDB();
    res.json(db.products);
  });

  app.post("/api/products", (req, res) => {
    const db = readDB();
    const product = req.body;
    const index = db.products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      db.products[index] = product;
    } else {
      db.products.push(product);
    }
    writeDB(db);
    res.json({ success: true });
  });

  app.delete("/api/products/:id", (req, res) => {
    const db = readDB();
    db.products = db.products.filter(p => p.id !== req.params.id);
    writeDB(db);
    res.json({ success: true });
  });

  app.put("/api/products/:id/stock", (req, res) => {
    const db = readDB();
    const product = db.products.find(p => p.id === req.params.id);
    if (product) {
      product.stock = req.body.stock;
      writeDB(db);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.get("/api/materials", (req, res) => {
    const db = readDB();
    res.json(db.materials);
  });

  app.post("/api/materials", (req, res) => {
    const db = readDB();
    const material = req.body;
    const index = db.materials.findIndex(m => m.id === material.id);
    if (index !== -1) {
      db.materials[index] = material;
    } else {
      db.materials.push(material);
    }
    writeDB(db);
    res.json({ success: true });
  });

  app.delete("/api/materials/:id", (req, res) => {
    const db = readDB();
    db.materials = db.materials.filter(m => m.id !== req.params.id);
    writeDB(db);
    res.json({ success: true });
  });

  app.get("/api/transactions", (req, res) => {
    const db = readDB();
    res.json(db.transactions);
  });

  app.post("/api/transactions", (req, res) => {
    const db = readDB();
    const tx = req.body;
    
    // Update stocks
    if (tx.cartItems) {
      for (const item of tx.cartItems) {
        const product = db.products.find(p => p.id === item.id || p.id === item.product_id);
        if (product) {
          product.stock -= item.quantity;
        }
      }
    }

    db.transactions.unshift(tx); // Newest first
    writeDB(db);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
