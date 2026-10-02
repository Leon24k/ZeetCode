---
title: Kursi Aula
difficulty: gampang
patterns: [Python sebagai kalkulator]
function: total_kursi
starter: |
  def total_kursi(baris, kursi_per_baris):
      # baris: banyaknya baris kursi
      # kursi_per_baris: banyaknya kursi di setiap baris
      # Kembalikan jumlah seluruh kursi.
      pass


  print(total_kursi(10, 12))
tests:
  - call: "total_kursi(10, 12)"
    expected: 120
  - call: "total_kursi(5, 8)"
    expected: 40
  - call: "total_kursi(1, 30)"
    expected: 30
    label: hanya satu baris
  - call: "total_kursi(0, 20)"
    expected: 0
    label: belum ada kursi yang dipasang
hints:
  - "Jika ada 10 baris dan setiap baris berisi 12 kursi, jumlah kursinya adalah 10 dikali 12."
  - "Di Python, perkalian ditulis dengan tanda bintang `*`. Kembalikan `baris * kursi_per_baris`."
solution: |
  def total_kursi(baris, kursi_per_baris):
      return baris * kursi_per_baris
explanation: |
  Soal ini menunjukkan bahwa Python bisa digunakan seperti kalkulator. Bedanya, perkalian ditulis dengan `*`, bukan `x`.

  Perhatikan juga bahwa hasil yang diminta adalah **angka**, bukan teks. Jika kamu menulis `return "120"`, test akan gagal karena `"120"` (teks) berbeda dengan `120` (angka).
---

Panitia seminar sedang menata kursi di aula kampus. Kursi disusun dalam beberapa baris, dan setiap baris berisi jumlah kursi yang sama. Panitia ingin tahu berapa banyak peserta yang bisa ditampung.

### Tugas kamu

Lengkapi fungsi `total_kursi(baris, kursi_per_baris)` dengan ketentuan berikut:

- `baris` adalah banyaknya baris kursi.
- `kursi_per_baris` adalah banyaknya kursi di setiap baris.
- Kembalikan jumlah seluruh kursi dalam bentuk angka.

### Contoh

```python
total_kursi(10, 12)  # 120
total_kursi(5, 8)    # 40
```
