---
title: Biaya Parkir Mal
difficulty: sedang
patterns: [Rumus bertahap, Batas maksimal]
function: biaya_parkir
starter: |
  def biaya_parkir(jam):
      # jam: lama parkir dalam jam (minimal 1)
      # Kembalikan biaya parkir sesuai aturan di soal.
      pass


  print(biaya_parkir(3))
tests:
  - call: "biaya_parkir(1)"
    expected: 5000
    label: jam pertama saja
  - call: "biaya_parkir(3)"
    expected: 11000
  - call: "biaya_parkir(7)"
    expected: 23000
  - call: "biaya_parkir(8)"
    expected: 25000
    label: melewati batas maksimal
  - call: "biaya_parkir(24)"
    expected: 25000
    label: parkir seharian
hints:
  - "Pisahkan biayanya menjadi dua bagian: jam pertama yang selalu Rp5.000, dan jam-jam berikutnya yang masing-masing Rp3.000."
  - "Banyaknya jam berikutnya adalah `jam - 1`. Jadi, biayanya adalah `5000 + (jam - 1) * 3000`."
  - "Terakhir, periksa batas maksimal. Jika biaya melebihi 25000, kembalikan 25000. Kamu juga bisa menggunakan fungsi bawaan `min(biaya, 25000)`."
solution: |
  def biaya_parkir(jam):
      biaya = 5000 + (jam - 1) * 3000
      if biaya > 25000:
          biaya = 25000
      return biaya
explanation: |
  Soal ini melatihmu menerjemahkan aturan bisnis menjadi kode, langkah demi langkah:

  1. Hitung biaya jam pertama dan jam-jam berikutnya.
  2. Terapkan batas maksimal.

  Tanda kurung pada `(jam - 1) * 3000` sangat penting. Tanpa kurung, Python akan mengerjakan `1 * 3000` terlebih dahulu, sehingga hasilnya menjadi salah.

  Untuk batas maksimal, kamu bisa memakai `if` seperti pada solusi di atas, atau fungsi bawaan `min()`: `return min(biaya, 25000)`. Fungsi `min()` mengembalikan nilai yang paling kecil, sehingga biaya tidak akan pernah melebihi 25000.
---

Sebuah mal menerapkan tarif parkir mobil sebagai berikut:

- Jam pertama dikenakan biaya **Rp5.000**.
- Setiap jam berikutnya dikenakan biaya **Rp3.000**.
- Biaya parkir paling mahal adalah **Rp25.000**, berapa pun lamanya.

### Tugas kamu

Lengkapi fungsi `biaya_parkir(jam)` dengan ketentuan berikut:

- `jam` adalah lama parkir dalam jam, berupa angka bulat minimal 1.
- Kembalikan biaya parkir sesuai aturan di atas.

### Contoh

```python
biaya_parkir(1)   # 5000
biaya_parkir(3)   # 5000 + 2 x 3000 = 11000
biaya_parkir(24)  # 25000 (batas maksimal)
```
