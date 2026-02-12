Cara Run Project

Clone repository ke local machine
git clone https://github.com/Lafuann/interactive-dashboard.git

Masuk ke folder project
cd interactive-dasboard

Install dependencies
npm install
atau
yarn install
atau
pnpm install

Jalankan project dalam mode development
npm run dev

Buka aplikasi melalui browser
http://localhost:3000

-> Halaman yang Sudah Selesai

1. Dashboard

- Menampilkan ringkasan data Products, Recipes, Carts, dan Posts
- Data diambil dari DummyJSON API
- Menggunakan komponen modular dan reusable

2. Products

- Menampilkan daftar produk
- Fitur pencarian produk berdasarkan nama
- Fitur sorting menggunakan dropdown
  - Price: Low to High
  - Price: High to Low
  - Rating: High to Low
  - Rating: Low to High
- Pagination

4. Recipes

- Menampilkan daftar recipes
- Filter recipes berdasarkan tag
- Data diambil dari DummyJSON API

→ Teknologi Tambahan yang Digunakan

1. Next.js (App Router)
   Digunakan sebagai framework utama untuk membangun aplikasi React dengan pendekatan App Router, mendukung server components, routing yang terstruktur, dan optimasi performa bawaan.

2. Tailwind CSS + Prettier
   Tailwind CSS digunakan untuk styling berbasis utility-first agar UI konsisten dan mudah di-maintain.
   Prettier digunakan untuk menjaga konsistensi format penulisan class Tailwind CSS agar lebih rapi dan terbaca.

3. CLSX + tailwind-merge
   Digunakan untuk mengelola conditional className dan menggabungkan class Tailwind CSS secara aman tanpa konflik antar utility.

4. Lucide React
   Digunakan sebagai library icon berbasis React untuk mempercantik tampilan dashboard dengan icon yang ringan, konsisten, dan mudah dikustomisasi.

5. Login
   Sistem autentikasi untuk mengakses seluruh halaman dashboard dengan validasi user dan proteksi route.

6. Redux Toolkit
   Digunakan sebagai state management untuk mengelola data global seperti autentikasi dan state aplikasi secara terpusat.
