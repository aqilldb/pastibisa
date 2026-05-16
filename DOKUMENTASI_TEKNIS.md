# Dokumentasi Teknis Project: Roti Bakar Oke POS System

Dokumen ini disusun untuk memberikan pemahaman mendalam mengenai struktur kode, logika aplikasi, dan integrasi teknologi yang digunakan dalam aplikasi POS (Point of Sale) "Roti Bakar Oke".

---

## 1. Arsitektur Dasar
Aplikasi ini dibangun menggunakan **React 18** dengan **Vite** sebagai build tool. Untuk styling, digunakan **Tailwind CSS** dengan metodologi utility-first untuk memastikan performa UI yang cepat dan responsif.

### Stack Teknologi:
- **Frontend**: React (Functional Components & Hooks)
- **State Management**: React `useState` & `useEffect` (Local State)
- **Animasi**: `framer-motion` (untuk transisi antar layar yang mulus)
- **AI Integration**: Google Gemini AI API (melalui `@google/genai`)
- **Icons**: Lucide React & Google Material Symbols

---

## 2. Bedah File & Folder (Deep Dive)

### `src/App.tsx` (The Controller)
Ini adalah jantung dari aplikasi. 
- **Fungsi Utama**: Mengatur navigasi antar layar (Routing sederhana menggunakan state) dan mengelola status Login (Role Selection).
- **Logika Kunci**:
  - `view`: State yang menentukan layar mana yang sedang aktif (POS, Dashboard, Input Stock, dll).
  - `role`: Menyimpan status apakah user login sebagai 'Owner' atau 'Staff', yang memicu perbedaan fitur di NavBar.
  - `cart`: Global state untuk menyimpan item yang dipilih pelanggan sebelum dibayar.

### `src/screens/` (Views/Halaman)
Setiap file di folder ini merepresentasikan satu layar penuh dalam aplikasi.
- **`POSView.tsx`**: Layar utama kasir. Menggunakan sistem grid untuk menampilkan produk. Memiliki fungsi `handleAddToCart` untuk memproses input pesanan.
- **`Dashboard.tsx`**: Khusus Owner. Menampilkan visualisasi data transaksi sederhana. Menggunakan komponen kartu untuk 'Quick Stats' seperti total penjualan.
- **`InventoryTrack.tsx`**: Sistem monitoring stok. Menggunakan list dinamis yang memfilter produk berdasarkan kategori.
- **`InputStock.tsx`**: Layar penambahan produk baru. Fitur unggulannya adalah **Image Preview** menggunakan `FileReader` API untuk memproses upload foto secara lokal sebelum disimpan.
- **`CartView.tsx`**: Logika kalkulasi harga, pajak, dan total. Menggunakan animasi `AnimatePresence` untuk transisi hapus item.

### `src/components/` (Reusable UI)
- **`AiChat.tsx`**: Komponen Chatbot. Menggunakan `react-markdown` untuk merender jawaban dari Gemini AI agar mendukung format teks tebal, miring, dan list (daftar menu).
- **`NavBar.tsx`**: Navigasi bawah (Mobile-friendly). Memiliki logika kondisional untuk menampilkan ikon yang berbeda berdasarkan `role` user.

### `src/services/geminiService.ts` (AI Integration)
File ini menangani komunikasi dengan API Gemini.
- **System Instruction**: Kami memberikan "identitas" kepada AI di sini sebagai Customer Service Roti Bakar Oke agar jawaban yang diberikan tetap relevan dengan konteks bisnis.

### `src/constants.ts` (Data Center)
Semua data statis dikelola di sini, termasuk:
- `LOGO_URL`: Link logo toko.
- `PRODUCTS`: Array objek produk yang berisi ID, Nama, Harga, dan Kategori. Ini memudahkan maintenance jika ada perubahan harga menu.

---

## 3. Fitur Utama & Logika Teknis

### A. AI Customer Service Terintegrasi
Chatbot AI tidak hanya sekadar membalas teks, tapi diintegrasikan ke dalam menu **Account > Customer Service**. 
- **Teknis**: Pesan dikirim sebagai `prompt` ke model `gemini-3-flash`. Responnya kemudian diparsing oleh `react-markdown` agar user bisa melihat menu dalam format daftar yang rapi.

### B. Validasi Upload Gambar (Input Stock)
Pada layar tambah stok, terdapat logika validasi:
```typescript
if (file.size > 2 * 1024 * 1024) { // Cek jika > 2MB
  alert('Ukuran file terlalu besar');
  return;
}
```
Ini memastikan aplikasi tetap ringan dan tidak crash karena mencoba memproses gambar berkualitas terlalu tinggi di sisi klien.

### C. Sistem Keranjang (Cart Logic)
Keranjang menggunakan sistem *unique key* berdasarkan ID Produk. Jika produk yang sama ditambahkan, sistem akan menjalankan fungsi `updateQuantity` alih-alih menambah baris baru, sehingga struk belanja tetap rapi.

---

## 4. Cara Penggunaan untuk Presentasi
1. **Login**: Tunjukkan perbedaan menu bawah antara Owner (ada Dashboard) dan Staff (hanya POS & Stok).
2. **Transaksi**: Pilih menu, masuk ke Keranjang, lakukan pembayaran, dan tunjukkan Layar Struk.
3. **AI Chat**: Buka Account > Customer Service. Tanya "Apa saja menu cokelat?" untuk mendemonstrasikan kecerdasan AI.
4. **Input Produk**: Buka Stok > Tambah Produk. Tunjukkan fitur live preview saat memilih gambar.

---
*Dibuat oleh AI Coding Assistant untuk Roti Bakar Oke.*
