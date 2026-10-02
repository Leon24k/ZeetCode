---
title: Durasi Film
difficulty: menantang
patterns: [Pembagian bulat, Sisa bagi, f-string]
function: durasi_film
starter: |
  def durasi_film(menit):
      # menit: durasi film dalam menit, contoh 135
      # Kembalikan teks dengan format "X jam Y menit".
      pass


  print(durasi_film(135))
tests:
  - call: "durasi_film(135)"
    expected: "'2 jam 15 menit'"
  - call: "durasi_film(90)"
    expected: "'1 jam 30 menit'"
  - call: "durasi_film(120)"
    expected: "'2 jam 0 menit'"
    label: pas dalam hitungan jam
  - call: "durasi_film(45)"
    expected: "'0 jam 45 menit'"
    label: kurang dari satu jam
hints:
  - "Satu jam terdiri dari 60 menit. Untuk mendapatkan jumlah jam penuh, bagi `menit` dengan 60 menggunakan pembagian bulat `//`."
  - "Sisa menit yang tidak cukup untuk satu jam bisa didapatkan dengan operator sisa bagi `%`, yaitu `menit % 60`."
  - "Susun hasilnya dengan f-string: `f\"{jam} jam {sisa} menit\"`. Pastikan ada spasi di tempat yang tepat."
solution: |
  def durasi_film(menit):
      jam = menit // 60   # banyaknya jam penuh
      sisa = menit % 60   # sisa menit
      return f"{jam} jam {sisa} menit"
explanation: |
  Pasangan operator `//` dan `%` sangat sering digunakan untuk memecah satuan, misalnya menit menjadi jam, detik menjadi menit, atau jumlah barang menjadi lusin dan sisanya.

  Untuk `menit = 135`:

  - `135 // 60` menghasilkan `2`, yaitu jumlah jam penuh.
  - `135 % 60` menghasilkan `15`, yaitu sisa menit.

  Setelah itu, f-string membantu menyusun hasilnya menjadi teks yang rapi. Perhatikan bahwa hasil yang diminta bertipe teks, sehingga sistem juga memeriksa spasi dan huruf besar-kecilnya. `"2 jam 15 menit"` dan `"2jam 15menit"` dianggap berbeda.
---

Aplikasi pemesanan tiket bioskop menyimpan durasi film dalam satuan menit, misalnya `135`. Angka seperti itu kurang nyaman dibaca, sehingga tim produk ingin menampilkannya dalam format jam dan menit.

### Tugas kamu

Lengkapi fungsi `durasi_film(menit)` dengan ketentuan berikut:

- `menit` adalah durasi film dalam menit (angka bulat, tidak negatif).
- Kembalikan **teks** dengan format `"X jam Y menit"`.

### Contoh

```python
durasi_film(135)  # '2 jam 15 menit'
durasi_film(45)   # '0 jam 45 menit'
```
