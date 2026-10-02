---
title: Umur Tahun Depan
difficulty: gampang
patterns: [Konversi tipe data]
function: umur_tahun_depan
starter: |
  def umur_tahun_depan(umur_teks):
      # umur_teks: umur dalam bentuk teks, contoh "19"
      # Kembalikan umur tahun depan dalam bentuk angka (int).
      pass


  print(umur_tahun_depan("19"))
tests:
  - call: "umur_tahun_depan('19')"
    expected: 20
  - call: "umur_tahun_depan('7')"
    expected: 8
  - call: "umur_tahun_depan('0')"
    expected: 1
    label: bayi yang baru lahir
hints:
  - "`umur_teks` bertipe teks (`str`), sehingga tidak bisa langsung dijumlahkan dengan angka. Coba ingat kembali fungsi untuk mengubah teks menjadi angka bulat."
  - "Gunakan `int(umur_teks)` untuk mengubahnya menjadi angka, lalu tambahkan `1`."
solution: |
  def umur_tahun_depan(umur_teks):
      umur = int(umur_teks)  # ubah teks menjadi angka
      return umur + 1
explanation: |
  Data yang berasal dari formulir, file, atau input pengguna sering kali berbentuk teks, meskipun isinya angka. Jika langsung dijumlahkan, misalnya `"19" + 1`, Python akan menampilkan `TypeError`.

  Karena itu, langkah pertama adalah **mengubah tipe datanya** dengan `int()`. Setelah menjadi angka, data tersebut bisa dihitung seperti biasa.

  Perhatikan juga bahwa hasil yang diminta adalah angka (`20`), bukan teks (`"20"`). Sistem test di ZeetCode memeriksa tipe data, jadi `"20"` akan dianggap salah.
---

Sebuah formulir pendaftaran menyimpan umur pengguna dalam bentuk teks, misalnya `"19"`. Panitia ingin menampilkan umur setiap peserta pada tahun depan.

### Tugas kamu

Lengkapi fungsi `umur_tahun_depan(umur_teks)` dengan ketentuan berikut:

- `umur_teks` adalah umur saat ini dalam bentuk teks.
- Kembalikan umur tahun depan dalam bentuk **angka bulat** (`int`).

### Contoh

```python
umur_tahun_depan("19")  # 20
umur_tahun_depan("0")   # 1
```
