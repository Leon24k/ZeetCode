---
title: Print atau Return?
difficulty: gampang
patterns: [return vs print]
function: sapa_pagi
starter: |
  def sapa_pagi():
      # Kode ini sudah menampilkan sapaan, tetapi test-nya masih gagal.
      # Coba jalankan dulu, lalu perbaiki.
      print("Selamat pagi, semuanya!")
tests:
  - call: "sapa_pagi()"
    expected: "'Selamat pagi, semuanya!'"
hints:
  - "Klik Jalankan terlebih dahulu dan baca keterangan test yang gagal. Apa yang tertulis di bagian **Hasilmu**?"
  - "Fungsi ini menampilkan teks dengan `print()`, tetapi tidak mengembalikan apa pun. Akibatnya, hasil fungsinya adalah `None`. Ganti `print(...)` dengan `return ...`."
solution: |
  def sapa_pagi():
      return "Selamat pagi, semuanya!"
explanation: |
  Ini adalah kesalahan yang paling sering dilakukan pemula, jadi bagus jika kamu mengalaminya sejak awal.

  - `print()` hanya **menampilkan** teks ke layar. Fungsi yang hanya berisi `print()` tetap mengembalikan `None`.
  - `return` **mengirimkan** hasil kepada pemanggil fungsi, sehingga hasilnya bisa diperiksa oleh sistem test.

  Ingat analoginya: `print()` seperti mengucapkan jawaban dengan suara keras, sedangkan `return` seperti menyerahkan kertas jawaban. Guru hanya bisa menilai jawaban yang diserahkan.
---

Temanmu sudah menulis sebuah fungsi untuk menyapa peserta kelas. Saat dijalankan, sapaannya muncul di bagian Output. Anehnya, test-nya tetap gagal. Ia meminta bantuanmu untuk mencari tahu penyebabnya.

### Tugas kamu

- Jalankan kode awal dan perhatikan hasil test-nya.
- Perbaiki fungsi `sapa_pagi()` agar **mengembalikan** teks `"Selamat pagi, semuanya!"`.

### Contoh

```python
sapa_pagi()  # 'Selamat pagi, semuanya!'
```
