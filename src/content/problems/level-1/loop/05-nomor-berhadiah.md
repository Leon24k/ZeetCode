---
title: Nomor Antrean Berhadiah
difficulty: menantang
patterns: [range, Sisa bagi, Penghitung]
function: nomor_berhadiah
starter: |
  def nomor_berhadiah(n):
      # n: banyaknya nomor antrean, dari 1 sampai n
      # Kembalikan banyaknya nomor yang habis dibagi 3 atau habis dibagi 5.
      pass


  print(nomor_berhadiah(10))
tests:
  - call: "nomor_berhadiah(10)"
    expected: 5
  - call: "nomor_berhadiah(15)"
    expected: 7
    label: nomor 15 habis dibagi 3 dan 5, dihitung satu kali
  - call: "nomor_berhadiah(2)"
    expected: 0
    label: belum ada nomor berhadiah
  - call: "nomor_berhadiah(100)"
    expected: 47
hints:
  - "Kamu perlu memeriksa setiap nomor dari 1 sampai `n`. Ingat, `range(1, n + 1)` menghasilkan angka 1 sampai `n`, karena batas akhirnya tidak ikut dihitung."
  - "Sebuah nomor habis dibagi 3 jika `nomor % 3 == 0`. Gabungkan dua syarat dengan `or`: `nomor % 3 == 0 or nomor % 5 == 0`."
  - "Siapkan penghitung `jumlah = 0` sebelum perulangan, lalu tambahkan 1 setiap kali syaratnya terpenuhi."
solution: |
  def nomor_berhadiah(n):
      jumlah = 0
      for nomor in range(1, n + 1):
          if nomor % 3 == 0 or nomor % 5 == 0:
              jumlah += 1
      return jumlah
explanation: |
  Soal ini menggabungkan tiga hal yang sudah kamu pelajari: `range()`, operator sisa bagi `%`, dan operator logika `or`.

  Dua hal yang perlu diperhatikan:

  1. **Batas `range()`.** Jika kamu menulis `range(1, n)`, nomor `n` tidak ikut diperiksa. Pada test `n = 10`, nomor 10 yang seharusnya berhadiah akan terlewat.
  2. **Nomor yang memenuhi dua syarat sekaligus.** Nomor 15 habis dibagi 3 dan juga habis dibagi 5. Karena kita menggunakan satu `if` dengan `or`, nomor tersebut tetap dihitung satu kali saja. Jika kamu menulis dua `if` terpisah, nomor 15 akan terhitung dua kali.
---

Sebuah bank sedang mengadakan program hadiah untuk nasabah. Setiap nasabah yang mendapat nomor antrean kelipatan 3 atau kelipatan 5 berhak mendapatkan suvenir. Petugas ingin tahu berapa suvenir yang perlu disiapkan.

### Tugas kamu

Lengkapi fungsi `nomor_berhadiah(n)` dengan ketentuan berikut:

- Nomor antrean dimulai dari 1 sampai `n`.
- Sebuah nomor berhadiah jika **habis dibagi 3 atau habis dibagi 5**.
- Kembalikan **banyaknya** nomor yang berhadiah.

### Contoh

```python
nomor_berhadiah(10)
# 5 (nomor 3, 5, 6, 9, dan 10)
```
