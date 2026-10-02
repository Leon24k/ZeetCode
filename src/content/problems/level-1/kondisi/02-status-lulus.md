---
title: Status Kelulusan
difficulty: gampang
patterns: [if/else]
function: status_lulus
starter: |
  def status_lulus(nilai):
      # nilai: nilai ujian (0 sampai 100)
      # Kembalikan "Lulus" jika nilai minimal 75, selain itu "Remedial".
      pass


  print(status_lulus(80))
tests:
  - call: "status_lulus(80)"
    expected: "'Lulus'"
  - call: "status_lulus(60)"
    expected: "'Remedial'"
  - call: "status_lulus(75)"
    expected: "'Lulus'"
    label: tepat di batas minimal
  - call: "status_lulus(74)"
    expected: "'Remedial'"
    label: kurang satu dari batas
hints:
  - "Kata \"minimal 75\" berarti nilai 75 juga sudah dianggap lulus. Operator mana yang tepat, `>` atau `>=`?"
  - "Gunakan `if nilai >= 75:` untuk mengembalikan `\"Lulus\"`, lalu `else:` untuk mengembalikan `\"Remedial\"`."
solution: |
  def status_lulus(nilai):
      if nilai >= 75:
          return "Lulus"
      else:
          return "Remedial"
explanation: |
  Soal ini terlihat sederhana, tetapi melatih satu hal yang sering terlewat, yaitu **nilai batas**. Jika kamu menulis `nilai > 75`, siswa dengan nilai tepat 75 akan dianggap remedial, padahal seharusnya lulus.

  Setiap kali membaca soal, perhatikan kata-kata seperti "minimal", "maksimal", "lebih dari", dan "kurang dari". Kata-kata itulah yang menentukan apakah kamu perlu `>` atau `>=`.
---

Guru matematika di sebuah SMA ingin mempercepat proses rekap nilai ujian. Batas nilai minimal untuk lulus adalah 75. Siswa yang nilainya di bawah itu harus mengikuti ujian remedial.

### Tugas kamu

Lengkapi fungsi `status_lulus(nilai)` dengan ketentuan berikut:

- `nilai` adalah nilai ujian berupa angka bulat dari 0 sampai 100.
- Kembalikan `"Lulus"` jika nilai **minimal 75**.
- Kembalikan `"Remedial"` jika nilai di bawah 75.

### Contoh

```python
status_lulus(80)  # 'Lulus'
status_lulus(60)  # 'Remedial'
```
