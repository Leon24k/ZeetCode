---
title: Saldo Dompet Digital
difficulty: sedang
patterns: [Mengganti isi variabel]
function: saldo_akhir
starter: |
  def saldo_akhir(saldo, top_up, belanja, cashback):
      # saldo: saldo awal
      # top_up: uang yang diisi ke dompet digital
      # belanja: uang yang dipakai untuk belanja
      # cashback: uang yang dikembalikan setelah belanja
      # Kembalikan saldo setelah semua transaksi.
      pass


  print(saldo_akhir(20000, 50000, 45000, 5000))
tests:
  - call: "saldo_akhir(20000, 50000, 45000, 5000)"
    expected: 30000
  - call: "saldo_akhir(0, 100000, 100000, 0)"
    expected: 0
    label: saldo habis tanpa cashback
  - call: "saldo_akhir(15000, 0, 0, 0)"
    expected: 15000
    label: tidak ada transaksi
  - call: "saldo_akhir(5000, 25000, 12000, 1200)"
    expected: 19200
hints:
  - "Bayangkan saldo diperbarui setiap kali ada transaksi. Mulailah dari saldo awal, lalu perbarui nilainya langkah demi langkah."
  - "Tulis tiga baris: `saldo = saldo + top_up`, lalu `saldo = saldo - belanja`, lalu `saldo = saldo + cashback`. Setelah itu, kembalikan `saldo`."
solution: |
  def saldo_akhir(saldo, top_up, belanja, cashback):
      saldo = saldo + top_up    # isi ulang
      saldo = saldo - belanja   # bayar belanjaan
      saldo = saldo + cashback  # terima cashback
      return saldo
explanation: |
  Soal ini melatihmu **mengganti isi variabel** berdasarkan nilai sebelumnya. Setiap baris mengambil nilai `saldo` saat ini, menghitungnya, lalu menyimpan hasilnya kembali ke `saldo`.

  Untuk test pertama, perubahan nilainya seperti ini:

  | Langkah        | Nilai `saldo` |
  | -------------- | ------------- |
  | awal           | 20000         |
  | setelah top up | 70000         |
  | setelah belanja | 25000        |
  | setelah cashback | 30000       |

  Kamu juga boleh menuliskannya dalam satu baris: `return saldo + top_up - belanja + cashback`. Namun, versi bertahap lebih mudah diikuti dan menggambarkan urutan transaksi yang sebenarnya.
---

Rina memakai dompet digital untuk belanja di minimarket. Hari ini, ia melakukan beberapa transaksi secara berurutan:

1. mengisi saldo (*top up*),
2. membayar belanjaan,
3. menerima *cashback* dari promo.

Ia ingin tahu sisa saldonya setelah semua transaksi selesai.

### Tugas kamu

Lengkapi fungsi `saldo_akhir(saldo, top_up, belanja, cashback)` dengan ketentuan berikut:

- `saldo` adalah saldo awal.
- `top_up`, `belanja`, dan `cashback` adalah nominal setiap transaksi.
- Kembalikan saldo setelah ketiga transaksi selesai.

### Contoh

```python
saldo_akhir(20000, 50000, 45000, 5000)
# 20000 + 50000 - 45000 + 5000 = 30000
```
