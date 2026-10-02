---
title: Total Belanja di Kasir
difficulty: sedang
patterns: [Lookup dict, Akumulasi]
function: total_belanja
starter: |
  def total_belanja(keranjang, harga):
      # keranjang: dict berisi nama barang dan jumlah yang dibeli
      # harga: dict berisi nama barang dan harga satuannya
      # Kembalikan total yang harus dibayar.
      pass


  print(total_belanja({"es teh": 2}, {"es teh": 3000}))
tests:
  - call: "total_belanja({'es teh': 2, 'gorengan': 3}, {'es teh': 3000, 'gorengan': 1000, 'nasi telur': 10000})"
    expected: 9000
  - call: "total_belanja({'nasi telur': 1}, {'nasi telur': 10000})"
    expected: 10000
  - call: "total_belanja({}, {'es teh': 3000})"
    expected: 0
    label: keranjang kosong
  - call: "total_belanja({'bakso': 1, 'es teh': 1}, {'es teh': 3000})"
    expected: 3000
    label: barang yang tidak dijual dilewati
  - call: "total_belanja({'nasi telur': 0}, {'nasi telur': 10000})"
    expected: 0
    label: jumlah barang nol
hints:
  - "Siapkan variabel `total = 0`, lalu telusuri isi keranjang. Agar mendapatkan nama barang dan jumlahnya sekaligus, gunakan `for barang, jumlah in keranjang.items():`."
  - "Di dalam perulangan, periksa apakah `barang` ada di dict `harga`. Jika ada, tambahkan `harga[barang] * jumlah` ke `total`. Jika tidak ada, lewati saja."
solution: |
  def total_belanja(keranjang, harga):
      total = 0
      for barang, jumlah in keranjang.items():
          if barang in harga:  # barang yang tidak dijual dilewati
              total += harga[barang] * jumlah
      return total
explanation: |
  Pada soal ini, ada dua dict yang bekerja bersama. Dict `keranjang` memberi tahu **barang apa yang dibeli dan berapa banyak**, sedangkan dict `harga` digunakan untuk **mencari harga** setiap barang.

  Pola **akumulasi** (membuat `total = 0`, lalu menambahkannya dengan `total += ...` di dalam perulangan) akan sering kamu gunakan. Pemeriksaan `if barang in harga` juga penting. Tanpa pemeriksaan itu, `harga['bakso']` akan menghasilkan `KeyError`.
---

Kali ini, kamu bertugas sebagai kasir di sebuah minimarket. Pembeli meletakkan barang belanjaannya di meja kasir, dan kamu perlu menghitung total yang harus dibayar.

### Tugas kamu

Lengkapi fungsi `total_belanja(keranjang, harga)` dengan ketentuan berikut:

- `keranjang` adalah dict berisi **nama barang → jumlah yang dibeli**.
- `harga` adalah dict berisi **nama barang → harga satuan**.
- Kembalikan **total harga** dalam bentuk angka.
- Jika ada barang di keranjang yang **tidak tercantum** di daftar harga, anggap barang itu tidak dijual dan **lewati** saja.

### Contoh

```python
keranjang = {"es teh": 2, "gorengan": 3}
harga = {"es teh": 3000, "gorengan": 1000, "nasi telur": 10000}

total_belanja(keranjang, harga)
# 2 x 3000 + 3 x 1000 = 9000
```
