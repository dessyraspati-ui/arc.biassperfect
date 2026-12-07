# ARC.BIAS

Website toko merch KPop ARC.BIAS: HTML, CSS, dan JavaScript statis, siap dipublikasikan lewat GitHub Pages.
Setiap halaman adalah file HTML tersendiri. Klik menu = browser berpindah ke file halaman tersebut.

## Struktur

```
arc-bias/
├── index.html        Beranda
├── product.html      Produk: katalog, pencarian, filter, dan detail produk (product.html?item=ID-PRODUK)
├── ulasan.html       Ulasan pembeli
├── cara-order.html   Cara order
├── tentang.html      Tentang kami
├── kontak.html       Kontak dan FAQ
├── checkout.html     Checkout (dibuka dari keranjang / tombol "Beli langsung")
├── style.css         Satu file gaya untuk semua halaman
├── script.js         Satu file logika untuk semua halaman (keranjang, katalog, checkout, ulasan)
├── images.js         Daftar lokasi foto produk
├── .nojekyll         Agar GitHub Pages menyajikan file apa adanya
└── assets/
    ├── produk/       Foto produk (Keychain BLACKPINK, BabyMonster, Hand Mirror, dll.)
    ├── katalog/      Foto katalog
    ├── sampul/       Foto sampul
    └── favicon.svg   Ikon tab browser
```

## Cara publikasi di GitHub Pages
1. Ekstrak ZIP, lalu buat repository baru di GitHub.
2. Unggah ISI folder `arc-bias` (index.html, style.css, script.js, images.js, assets, dst.), bukan folder pembungkusnya.
   `index.html` harus berada di root repository.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
4. Tunggu beberapa menit, lalu buka `https://USERNAME.github.io/NAMA-REPO/`.

## Mengubah isi toko
- Nomor WhatsApp, link TikTok/Instagram/Shopee, jam layanan, ongkir, daftar grup, member, harga, dan ulasan:
  bagian "PUSAT PENGATURAN" di awal `script.js`.
- Foto baru: simpan file di `assets/produk`, `assets/katalog`, atau `assets/sampul`, lalu tambahkan satu baris di `images.js`.
- Teks halaman statis (Cara Order, Tentang, Kontak/FAQ): edit langsung di file HTML-nya.

## Catatan
- Swiper, SweetAlert2, jsPDF, Font Awesome, dan Google Fonts dimuat dari CDN, jadi pengunjung perlu koneksi internet.
- Keranjang, ulasan yang ditulis pengunjung, dan riwayat pesanan disimpan di browser pengunjung (localStorage).
- `assets/katalog/keychain-hearts2hearts-versi-lama.jpg` adalah foto lama yang tidak dipakai (tertimpa foto yang lebih jelas); aman dihapus.
