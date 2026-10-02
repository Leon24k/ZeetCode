---
title: Ganjil atau Genap
difficulty: gampang
patterns: [Sisa bagi, if/else]
function: ganjil_genap
starter: |
  def ganjil_genap(angka):
      # angka: bilangan bulat
      # Kembalikan "genap" atau "ganjil".
      pass


  print(ganjil_genap(4))
tests:
  - call: "ganjil_genap(4)"
    expected: "'genap'"
  - call: "ganjil_genap(7)"
    expected: "'ganjil'"
  - call: "ganjil_genap(0)"
    expected: "'genap'"
    label: nol termasuk genap
  - call: "ganjil_genap(-3)"
    expected: "'ganjil'"
    label: bilangan negatif
hints:
  - "Bilangan genap adalah bilangan yang habis dibagi 2. Ingat kembali operator sisa bagi `%` dari materi sebelumnya."
  - "Jika `angka % 2 == 0`, bilangan tersebut genap. Selain itu, bilangan tersebut ganjil. Gunakan `if` dan `else` untuk memilih teks yang dikembalikan."
solution: |
  def ganjil_genap(angka):
      if angka % 2 == 0:
          return "genap"
      else:
          return "ganjil"
explanation: |
  Kunci soal ini adalah operator sisa bagi `%`. Bilangan genap selalu memiliki sisa `0` saat dibagi 2, sedangkan bilangan ganjil memiliki sisa `1`.

  Python juga menangani bilangan negatif dengan benar: `-3 % 2` menghasilkan `1`, sehingga `-3` tetap terdeteksi sebagai ganjil.

  Karena setiap cabang sudah memakai `return`, bagian `else` sebenarnya boleh dihilangkan:

  ```python
  if angka % 2 == 0:
      return "genap"
  return "ganjil"
  ```
---

Panitia lomba tujuhbelasan membagi peserta ke dua tim berdasarkan nomor undian. Peserta dengan nomor genap masuk tim merah, sedangkan peserta dengan nomor ganjil masuk tim putih. Langkah pertamanya adalah menentukan apakah sebuah nomor itu ganjil atau genap.

### Tugas kamu

Lengkapi fungsi `ganjil_genap(angka)` dengan ketentuan berikut:

- `angka` adalah bilangan bulat, bisa positif, nol, atau negatif.
- Kembalikan teks `"genap"` jika angka tersebut genap.
- Kembalikan teks `"ganjil"` jika angka tersebut ganjil.

### Contoh

```python
ganjil_genap(4)  # 'genap'
ganjil_genap(7)  # 'ganjil'
```
