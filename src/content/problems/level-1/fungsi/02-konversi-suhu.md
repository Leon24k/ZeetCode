---
title: Konversi Suhu
difficulty: gampang
patterns: [Fungsi dengan return, Rumus]
function: celsius_ke_fahrenheit
starter: |
  def celsius_ke_fahrenheit(celsius):
      # celsius: suhu dalam derajat Celsius
      # Kembalikan suhu dalam derajat Fahrenheit.
      pass


  print(celsius_ke_fahrenheit(100))
tests:
  - call: "celsius_ke_fahrenheit(100)"
    expected: 212.0
    label: titik didih air
  - call: "celsius_ke_fahrenheit(0)"
    expected: 32.0
    label: titik beku air
  - call: "celsius_ke_fahrenheit(37)"
    expected: 98.6
    label: suhu tubuh normal
  - call: "celsius_ke_fahrenheit(-40)"
    expected: -40.0
    label: suhu yang sama di kedua skala
hints:
  - "Rumus konversinya adalah `F = C × 9 ÷ 5 + 32`."
  - "Di Python, tulis rumus tersebut sebagai `celsius * 9 / 5 + 32`. Gunakan `/` (pembagian biasa), bukan `//`, agar hasil desimalnya tidak terbuang."
solution: |
  def celsius_ke_fahrenheit(celsius):
      return celsius * 9 / 5 + 32
explanation: |
  Fungsi sangat cocok untuk membungkus sebuah **rumus**. Rumusnya cukup ditulis satu kali, lalu bisa dipakai untuk suhu berapa pun.

  Perhatikan pemilihan operatornya. Jika kamu menggunakan `//`, hasil untuk 37°C menjadi `98` karena bagian desimalnya terbuang. Dengan `/`, hasilnya tetap akurat, yaitu `98.6`.

  Python juga mengikuti urutan operasi matematika yang biasa: perkalian dan pembagian dikerjakan lebih dulu, baru penjumlahan. Karena itu, kamu tidak perlu menambahkan tanda kurung pada rumus ini.
---

Sebuah aplikasi cuaca ingin menampilkan suhu dalam dua satuan, yaitu Celsius dan Fahrenheit, agar bisa dipakai oleh wisatawan mancanegara.

### Tugas kamu

Lengkapi fungsi `celsius_ke_fahrenheit(celsius)` dengan ketentuan berikut:

- `celsius` adalah suhu dalam derajat Celsius.
- Kembalikan suhu dalam derajat Fahrenheit menggunakan rumus `F = C × 9 ÷ 5 + 32`.

### Contoh

```python
celsius_ke_fahrenheit(100)  # 212.0
celsius_ke_fahrenheit(37)   # 98.6
```
