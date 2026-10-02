---
title: Patungan Makan Bareng
difficulty: gampang
patterns: [Pembagian bulat]
function: bayar_per_orang
starter: |
  def bayar_per_orang(total, jumlah_orang):
      # total: total tagihan makan
      # jumlah_orang: banyaknya orang yang ikut patungan
      # Kembalikan uang yang dibayar setiap orang (angka bulat, dibulatkan ke bawah).
      pass


  print(bayar_per_orang(60000, 3))
tests:
  - call: "bayar_per_orang(60000, 3)"
    expected: 20000
  - call: "bayar_per_orang(50000, 3)"
    expected: 16666
    label: tidak habis dibagi, dibulatkan ke bawah
  - call: "bayar_per_orang(75000, 4)"
    expected: 18750
  - call: "bayar_per_orang(12000, 1)"
    expected: 12000
    label: makan sendirian
hints:
  - "Pembagian biasa dengan `/` selalu menghasilkan angka desimal, misalnya `50000 / 3` menghasilkan `16666.666...`. Padahal, yang diminta adalah angka bulat."
  - "Gunakan operator pembagian bulat `//`. Operator ini membuang bagian desimal dan membulatkan hasilnya ke bawah."
solution: |
  def bayar_per_orang(total, jumlah_orang):
      return total // jumlah_orang
explanation: |
  Perbedaan antara `/` dan `//` sering membingungkan pemula, jadi mari kita bandingkan:

  - `50000 / 3` menghasilkan `16666.666666666668` (bertipe `float`).
  - `50000 // 3` menghasilkan `16666` (bertipe `int`).

  Jika kamu menggunakan `/`, hasilnya bertipe `float`, sehingga test kedua akan gagal. Operator `//` cocok digunakan setiap kali kamu membutuhkan hasil bagi berupa angka bulat, misalnya menghitung jumlah jam dari menit atau jumlah halaman dari banyaknya baris.
---

Kamu dan teman-temanmu baru saja selesai makan bersama di warung lesehan. Tagihannya akan dibagi rata. Agar tidak repot dengan uang receh, setiap orang membayar hasil pembagian yang **dibulatkan ke bawah**. Kekurangannya akan ditanggung oleh orang yang paling banyak makan.

### Tugas kamu

Lengkapi fungsi `bayar_per_orang(total, jumlah_orang)` dengan ketentuan berikut:

- `total` adalah total tagihan makan.
- `jumlah_orang` adalah banyaknya orang yang ikut patungan (selalu lebih dari 0).
- Kembalikan uang yang dibayar setiap orang dalam bentuk **angka bulat**, dibulatkan ke bawah.

### Contoh

```python
bayar_per_orang(60000, 3)  # 20000
bayar_per_orang(50000, 3)  # 16666
```
