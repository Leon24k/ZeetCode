---
title: Rapor Akhir Semester
difficulty: menantang
patterns: [Fungsi bantuan, Memecah masalah]
function: rapor
starter: |
  def nilai_akhir(tugas, uts, uas):
      # Kembalikan nilai akhir berbobot (angka bulat, dibulatkan ke bawah).
      pass


  def predikat(nilai):
      # Kembalikan "A", "B", "C", atau "D".
      pass


  def rapor(tugas, uts, uas):
      # Gunakan kedua fungsi di atas.
      # Kembalikan teks dengan format "82 (B)".
      pass


  print(rapor(80, 75, 90))
tests:
  - call: "rapor(80, 75, 90)"
    expected: "'82 (B)'"
  - call: "rapor(90, 90, 90)"
    expected: "'90 (A)'"
  - call: "rapor(85, 85, 85)"
    expected: "'85 (A)'"
    label: tepat di batas A
  - call: "rapor(50, 60, 55)"
    expected: "'55 (C)'"
    label: tepat di batas C
  - call: "rapor(40, 50, 30)"
    expected: "'39 (D)'"
hints:
  - "Kerjakan satu fungsi dalam satu waktu. Mulailah dari `nilai_akhir`. Bobot 30%, 30%, dan 40% bisa dihitung sebagai `(tugas * 3 + uts * 3 + uas * 4) // 10`."
  - "Setelah itu, lengkapi `predikat` dengan `if/elif/else`. Mulailah dari syarat yang paling ketat, yaitu `nilai >= 85`."
  - "Di dalam `rapor`, panggil kedua fungsi tersebut: `n = nilai_akhir(tugas, uts, uas)`, lalu `p = predikat(n)`. Terakhir, kembalikan `f\"{n} ({p})\"`."
solution: |
  def nilai_akhir(tugas, uts, uas):
      # bobot: tugas 30%, UTS 30%, UAS 40%
      return (tugas * 3 + uts * 3 + uas * 4) // 10


  def predikat(nilai):
      if nilai >= 85:
          return "A"
      elif nilai >= 70:
          return "B"
      elif nilai >= 55:
          return "C"
      else:
          return "D"


  def rapor(tugas, uts, uas):
      n = nilai_akhir(tugas, uts, uas)
      p = predikat(n)
      return f"{n} ({p})"
explanation: |
  Soal ini melatih salah satu kebiasaan terpenting dalam pemrograman, yaitu **memecah masalah besar menjadi fungsi-fungsi kecil**. Setiap fungsi hanya mengurus satu tugas:

  - `nilai_akhir` menghitung nilai berbobot.
  - `predikat` menentukan huruf berdasarkan nilai.
  - `rapor` menggabungkan keduanya menjadi teks akhir.

  Keuntungannya, setiap fungsi bisa diuji secara terpisah. Jika hasilnya salah, kamu cukup memeriksa fungsi yang bermasalah, tanpa harus membaca seluruh kode.

  Pada `nilai_akhir`, bobot dihitung dengan bilangan bulat (`* 3`, `* 3`, `* 4`, lalu `// 10`) agar hasilnya tetap berupa angka bulat. Cara ini setara dengan `tugas * 0.3 + uts * 0.3 + uas * 0.4`, tetapi terhindar dari masalah angka desimal.
---

Sekolah menghitung nilai rapor dari tiga komponen dengan bobot yang berbeda. Nilai akhir tersebut kemudian diubah menjadi predikat huruf.

**Bobot nilai:**

| Komponen | Bobot |
| -------- | ----- |
| Tugas    | 30%   |
| UTS      | 30%   |
| UAS      | 40%   |

Nilai akhir dibulatkan ke bawah menjadi angka bulat.

**Predikat:**

| Nilai akhir | Predikat |
| ----------- | -------- |
| 85 ke atas  | A        |
| 70 – 84     | B        |
| 55 – 69     | C        |
| di bawah 55 | D        |

### Tugas kamu

Kode awal sudah menyiapkan tiga fungsi. Lengkapi semuanya:

- `nilai_akhir(tugas, uts, uas)` mengembalikan nilai akhir berbobot.
- `predikat(nilai)` mengembalikan huruf predikat.
- `rapor(tugas, uts, uas)` memanggil kedua fungsi di atas, lalu mengembalikan teks dengan format `"<nilai> (<predikat>)"`.

Sistem test hanya memanggil fungsi `rapor`.

### Contoh

```python
rapor(80, 75, 90)
# nilai akhir: (80 x 3 + 75 x 3 + 90 x 4) // 10 = 82
# hasil: '82 (B)'
```
