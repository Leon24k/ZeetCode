---
title: Total Belanjaan
difficulty: gampang
patterns: [Akumulasi]
function: total_harga
starter: |
  def total_harga(harga):
      # harga: list berisi harga setiap barang, contoh [5000, 12000, 3000]
      # Kembalikan jumlah seluruh harga.
      pass


  print(total_harga([5000, 12000, 3000]))
tests:
  - call: "total_harga([5000, 12000, 3000])"
    expected: 20000
  - call: "total_harga([2500])"
    expected: 2500
  - call: "total_harga([1000, 1000, 1000, 1000])"
    expected: 4000
  - call: "total_harga([])"
    expected: 0
    label: keranjang kosong
hints:
  - "Siapkan variabel `total = 0` sebelum perulangan. Variabel ini akan menampung jumlah sementara."
  - "Telusuri setiap harga dengan `for h in harga:`, lalu tambahkan ke total dengan `total += h`. Setelah perulangan selesai, kembalikan `total`."
solution: |
  def total_harga(harga):
      total = 0
      for h in harga:
          total += h
      return total
explanation: |
  Ini adalah contoh paling dasar dari pola **akumulasi**: siapkan nilai awal, lalu tambahkan sedikit demi sedikit di setiap putaran.

  Perhatikan test terakhir. Jika list kosong, perulangan tidak berjalan sama sekali, sehingga fungsi mengembalikan nilai awal, yaitu `0`. Hasil ini sudah benar tanpa perlu pemeriksaan tambahan.

  Python sebenarnya memiliki fungsi bawaan `sum(harga)` yang hasilnya sama. Namun, memahami cara kerja akumulasi secara manual sangat penting, karena pola ini akan kamu gunakan untuk banyak hal lain, seperti mencari nilai terbesar atau menghitung data yang memenuhi syarat tertentu.
---

Seorang kasir mencatat harga setiap barang yang dipindai ke dalam sebuah list. Setelah semua barang selesai dipindai, ia perlu mengetahui total yang harus dibayar pembeli.

### Tugas kamu

Lengkapi fungsi `total_harga(harga)` dengan ketentuan berikut:

- `harga` adalah list berisi harga setiap barang.
- Kembalikan jumlah seluruh harga di dalam list.
- Jika list kosong, kembalikan `0`.

Untuk latihan ini, coba gunakan perulangan `for`, bukan fungsi bawaan `sum()`.

### Contoh

```python
total_harga([5000, 12000, 3000])  # 20000
total_harga([])                   # 0
```
