---
title: Predikat Nilai Rapor
difficulty: sedang
patterns: [if/elif/else, Urutan kondisi]
function: predikat
starter: |
  def predikat(nilai):
      # nilai: angka 0 sampai 100
      # Kembalikan "A", "B", "C", atau "D" sesuai tabel di soal.
      pass


  print(predikat(92))
tests:
  - call: "predikat(92)"
    expected: "'A'"
  - call: "predikat(80)"
    expected: "'B'"
  - call: "predikat(65)"
    expected: "'C'"
  - call: "predikat(40)"
    expected: "'D'"
  - call: "predikat(90)"
    expected: "'A'"
    label: tepat di batas A
  - call: "predikat(75)"
    expected: "'B'"
    label: tepat di batas B
  - call: "predikat(59)"
    expected: "'D'"
    label: satu angka di bawah batas C
hints:
  - "Ada empat kemungkinan hasil, jadi kamu membutuhkan `if`, beberapa `elif`, dan `else`."
  - "Ingat, Python berhenti di syarat pertama yang terpenuhi. Mulailah dari syarat yang paling ketat, yaitu `nilai >= 90`, lalu turun ke `>= 75` dan `>= 60`."
  - "Nilai yang tidak memenuhi satu pun syarat di atas pasti di bawah 60. Kasus ini cukup ditangani dengan `else`."
solution: |
  def predikat(nilai):
      if nilai >= 90:
          return "A"
      elif nilai >= 75:
          return "B"
      elif nilai >= 60:
          return "C"
      else:
          return "D"
explanation: |
  Soal ini menguji pemahamanmu tentang **urutan pemeriksaan** pada `if/elif/else`.

  Karena syarat diperiksa dari atas, kita tidak perlu menulis `nilai >= 75 and nilai < 90` untuk predikat B. Jika program sampai ke baris `elif nilai >= 75`, artinya syarat `nilai >= 90` sudah pasti tidak terpenuhi.

  Jika urutannya dibalik, misalnya `nilai >= 60` diletakkan paling atas, nilai 92 akan langsung mendapat predikat C. Inilah kesalahan yang paling sering terjadi pada soal jenis ini.
---

Wali kelas sedang menyiapkan rapor akhir semester. Setiap nilai perlu diubah menjadi predikat huruf sesuai tabel berikut.

| Nilai       | Predikat |
| ----------- | -------- |
| 90 – 100    | A        |
| 75 – 89     | B        |
| 60 – 74     | C        |
| di bawah 60 | D        |

### Tugas kamu

Lengkapi fungsi `predikat(nilai)` dengan ketentuan berikut:

- `nilai` adalah angka bulat dari 0 sampai 100.
- Kembalikan predikat huruf (`"A"`, `"B"`, `"C"`, atau `"D"`) sesuai tabel di atas.

### Contoh

```python
predikat(92)  # 'A'
predikat(65)  # 'C'
```
