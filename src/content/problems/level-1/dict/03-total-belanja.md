---
title: Total Belanja di Kasir
difficulty: sedang
patterns: [Lookup dict, Akumulasi]
function: total_belanja
starter: |
  def total_belanja(keranjang, harga):
      # keranjang: dict menu -> jumlah yang dibeli
      # harga: dict menu -> harga satuan
      # kembalikan total yang harus dibayar (angka)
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
    label: ada barang yang nggak dijual, dilewati
  - call: "total_belanja({'nasi telur': 0}, {'nasi telur': 10000})"
    expected: 0
    label: jumlahnya nol
hints:
  - "Siapin `total = 0`, terus loop isi keranjang. Biar dapet nama menu sekaligus jumlahnya, pakai `for menu, jumlah in keranjang.items():`."
  - "Di dalam loop: kalau `menu` ada di dict `harga`, tambahin `harga[menu] * jumlah` ke `total`. Kalau nggak ada, lewati aja."
solution: |
  def total_belanja(keranjang, harga):
      total = 0
      for menu, jumlah in keranjang.items():
          if menu in harga:              # barang yang nggak dijual dilewati
              total += harga[menu] * jumlah
      return total
explanation: |
  Ada dua dict yang kerja bareng: `keranjang` buat tahu **beli apa dan berapa**, `harga` buat **nyari harga** tiap barang.

  Pola **akumulasi** (`total = 0` lalu `total += ...` di dalam loop) bakal sering kamu pakai. Cek `if menu in harga` itu penting, tanpa itu `harga['bakso']` bakal bikin `KeyError`.
---

Sekarang kamu jadi kasir minimarket. Pembeli naruh belanjaannya, dan kamu harus ngitung total yang harus dibayar.

Bikin fungsi `total_belanja(keranjang, harga)`:

- `keranjang` adalah dict **nama barang → jumlah yang dibeli**.
- `harga` adalah dict **nama barang → harga satuan**.
- Kembalikan **total harga** (angka).
- Kalau ada barang di keranjang yang **nggak ada** di daftar harga, anggap barang itu nggak dijual dan **lewati** aja.

### Contoh

```python
keranjang = {"es teh": 2, "gorengan": 3}
harga = {"es teh": 3000, "gorengan": 1000, "nasi telur": 10000}

total_belanja(keranjang, harga)
# 2 x 3000 + 3 x 1000 = 9000
```
