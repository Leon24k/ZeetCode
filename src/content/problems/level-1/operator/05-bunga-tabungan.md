---
title: Tabungan Berbunga
difficulty: menantang
patterns: [Pangkat, Urutan operasi, Pembulatan]
function: tabungan_akhir
starter: |
  def tabungan_akhir(modal, bunga_persen, tahun):
      # modal: uang yang ditabung di awal
      # bunga_persen: bunga per tahun dalam persen, contoh 5 berarti 5%
      # tahun: lama menabung
      # Kembalikan saldo akhir, dibulatkan ke bilangan bulat terdekat.
      pass


  print(tabungan_akhir(1000000, 5, 2))
tests:
  - call: "tabungan_akhir(1000000, 5, 2)"
    expected: 1102500
  - call: "tabungan_akhir(1000000, 10, 3)"
    expected: 1331000
  - call: "tabungan_akhir(500000, 3, 1)"
    expected: 515000
  - call: "tabungan_akhir(2000000, 0, 5)"
    expected: 2000000
    label: tanpa bunga
  - call: "tabungan_akhir(750000, 4, 0)"
    expected: 750000
    label: belum genap setahun
hints:
  - "Setiap tahun, saldo dikalikan dengan `(1 + bunga_persen / 100)`. Misalnya, bunga 5% berarti saldo dikalikan 1.05 setiap tahun."
  - "Karena perkalian itu diulang sebanyak `tahun` kali, kamu bisa menggunakan pangkat: `modal * (1 + bunga_persen / 100) ** tahun`. Perhatikan tanda kurungnya."
  - "Hasil perhitungan berupa angka desimal. Bulatkan dengan `round(...)` tanpa argumen kedua agar hasilnya menjadi bilangan bulat."
solution: |
  def tabungan_akhir(modal, bunga_persen, tahun):
      pengali = 1 + bunga_persen / 100
      return round(modal * pengali ** tahun)
explanation: |
  Soal ini menggunakan rumus **bunga majemuk**, yaitu bunga yang dihitung dari saldo terbaru, bukan dari modal awal saja. Untuk test pertama:

  | Tahun | Perhitungan            | Saldo     |
  | ----- | ---------------------- | --------- |
  | awal  | -                      | 1.000.000 |
  | 1     | 1.000.000 × 1.05       | 1.050.000 |
  | 2     | 1.050.000 × 1.05       | 1.102.500 |

  Karena saldo dikalikan 1.05 sebanyak dua kali, rumusnya bisa diringkas menjadi `modal * 1.05 ** 2`.

  Perhatikan **urutan operasinya**. Pangkat dikerjakan sebelum perkalian, sehingga `modal * pengali ** tahun` berarti `modal * (pengali ** tahun)`, sesuai yang kita inginkan. Namun, `1 + bunga_persen / 100` perlu diberi tanda kurung jika ditulis langsung di dalam rumus, karena pangkat juga dikerjakan sebelum penjumlahan.

  Kita juga memakai `round()` karena perhitungan desimal di komputer bisa menghasilkan angka seperti `1331000.0000000005`. Setelah dibulatkan, hasilnya menjadi `1331000`.
---

Dina menabung di sebuah bank yang memberikan bunga tahunan. Bunganya bersifat majemuk, artinya bunga tahun berikutnya dihitung dari saldo yang sudah ditambah bunga tahun sebelumnya.

Rumus saldo akhirnya adalah:

```
saldo akhir = modal × (1 + bunga ÷ 100) ^ tahun
```

### Tugas kamu

Lengkapi fungsi `tabungan_akhir(modal, bunga_persen, tahun)` dengan ketentuan berikut:

- `modal` adalah uang yang ditabung di awal.
- `bunga_persen` adalah bunga per tahun dalam persen.
- `tahun` adalah lama menabung.
- Kembalikan saldo akhir, **dibulatkan ke bilangan bulat terdekat**.

### Contoh

```python
tabungan_akhir(1000000, 5, 2)   # 1102500
tabungan_akhir(1000000, 10, 3)  # 1331000
```
