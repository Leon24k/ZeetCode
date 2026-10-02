---
title: Hitung Kembalian
difficulty: gampang
patterns: [Operasi aritmatika]
function: hitung_kembalian
starter: |
  def hitung_kembalian(bayar, total):
      # bayar: uang yang diberikan pembeli
      # total: total harga belanjaan
      # Kembalikan besar uang kembalian.
      pass


  print(hitung_kembalian(50000, 32000))
tests:
  - call: "hitung_kembalian(50000, 32000)"
    expected: 18000
  - call: "hitung_kembalian(20000, 15500)"
    expected: 4500
  - call: "hitung_kembalian(10000, 10000)"
    expected: 0
    label: uang pas
hints:
  - "Kembalian adalah selisih antara uang yang dibayarkan dan total belanja."
  - "Hitung `bayar - total`, lalu kembalikan hasilnya dengan `return`."
solution: |
  def hitung_kembalian(bayar, total):
      kembalian = bayar - total
      return kembalian
explanation: |
  Soal ini hanya membutuhkan satu operasi pengurangan. Hal terpenting yang perlu kamu biasakan adalah **mengembalikan** hasilnya dengan `return`, bukan menampilkannya dengan `print()`.

  Kamu juga boleh menuliskannya dalam satu baris: `return bayar - total`. Namun, menyimpan hasil ke variabel bernama `kembalian` terlebih dahulu membuat kode lebih mudah dibaca.
---

Seorang pembeli menyerahkan uang ke kasir untuk membayar belanjaannya. Kasir perlu menghitung berapa uang kembalian yang harus diberikan.

### Tugas kamu

Lengkapi fungsi `hitung_kembalian(bayar, total)` dengan ketentuan berikut:

- `bayar` adalah uang yang diberikan pembeli.
- `total` adalah total harga belanjaan.
- Kembalikan besar uang kembalian.

Kamu boleh menganggap uang yang dibayarkan selalu cukup.

### Contoh

```python
hitung_kembalian(50000, 32000)  # 18000
hitung_kembalian(10000, 10000)  # 0
```
