---
title: Rata-rata Nilai Kelas
difficulty: gampang
patterns: [sum dan len]
function: rata_rata
starter: |
  def rata_rata(nilai):
      # nilai: list berisi nilai ujian
      # Kembalikan rata-rata nilai, atau 0 jika list kosong.
      pass


  print(rata_rata([80, 75, 90, 65]))
tests:
  - call: "rata_rata([80, 75, 90, 65])"
    expected: 77.5
  - call: "rata_rata([100])"
    expected: 100.0
  - call: "rata_rata([70, 80, 90])"
    expected: 80.0
  - call: "rata_rata([])"
    expected: 0
    label: belum ada nilai
hints:
  - "Rata-rata adalah jumlah semua nilai dibagi banyaknya data. Kamu bisa memakai fungsi bawaan `sum()` dan `len()`."
  - "Jika list kosong, `len(nilai)` bernilai 0 dan pembagian akan menghasilkan `ZeroDivisionError`. Periksa dulu dengan `if not nilai:` atau `if len(nilai) == 0:`, lalu kembalikan `0`."
solution: |
  def rata_rata(nilai):
      if not nilai:  # list kosong
          return 0
      return sum(nilai) / len(nilai)
explanation: |
  Fungsi bawaan `sum()` dan `len()` membuat perhitungan rata-rata menjadi sangat singkat. Namun, bagian terpenting dari soal ini adalah **menangani list kosong**.

  Tanpa pemeriksaan di awal, `sum([]) / len([])` sama dengan `0 / 0`, sehingga Python menampilkan `ZeroDivisionError`. Kebiasaan memeriksa kasus kosong sebelum memproses data akan menyelamatkanmu dari banyak bug.

  Di Python, list kosong dianggap bernilai `False`. Karena itu, `if not nilai:` bisa dibaca sebagai "jika nilai kosong".
---

Wali kelas ingin mengetahui rata-rata nilai ujian matematika di kelasnya untuk dilaporkan ke kepala sekolah.

### Tugas kamu

Lengkapi fungsi `rata_rata(nilai)` dengan ketentuan berikut:

- `nilai` adalah list berisi nilai ujian setiap siswa.
- Kembalikan rata-rata nilai tersebut.
- Jika list kosong, kembalikan `0`.

### Contoh

```python
rata_rata([80, 75, 90, 65])  # 77.5
rata_rata([])                # 0
```
