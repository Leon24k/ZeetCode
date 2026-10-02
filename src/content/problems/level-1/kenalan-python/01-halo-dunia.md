---
title: Halo, Dunia!
difficulty: gampang
patterns: [return teks]
function: salam
starter: |
  def salam():
      # Kembalikan teks "Halo, Dunia!" dengan return.
      pass


  # Baris di bawah ini menampilkan hasil fungsi ke bagian Output.
  print(salam())
tests:
  - call: "salam()"
    expected: "'Halo, Dunia!'"
hints:
  - "Ganti baris `pass` dengan `return`, diikuti teks yang diminta."
  - "Teks harus diapit tanda kutip dan ditulis persis sama, termasuk huruf kapital, koma, spasi, dan tanda seru: `return \"Halo, Dunia!\"`."
solution: |
  def salam():
      return "Halo, Dunia!"
explanation: |
  Selamat, ini adalah program pertamamu!

  Menampilkan "Halo, Dunia!" (dalam bahasa Inggris, *Hello, World!*) adalah tradisi lama bagi siapa pun yang baru belajar bahasa pemrograman.

  Perhatikan bahwa sistem test memeriksa teks secara **persis**. `"halo, dunia!"` (huruf kecil) atau `"Halo Dunia"` (tanpa koma dan tanda seru) akan dianggap berbeda. Ketelitian seperti ini akan sangat membantumu di soal-soal berikutnya.
---

Mari kita mulai dengan tradisi yang dilakukan hampir semua programmer saat pertama kali belajar: membuat program yang menyapa dunia.

### Tugas kamu

Lengkapi fungsi `salam()` agar mengembalikan teks `"Halo, Dunia!"`.

Jika belum tahu caranya, baca kembali bagian **Cara mengerjakan soal di ZeetCode** pada materi di atas, atau buka petunjuk di bawah.

### Contoh

```python
salam()  # 'Halo, Dunia!'
```
