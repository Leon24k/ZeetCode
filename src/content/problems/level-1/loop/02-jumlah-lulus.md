---
title: Hitung yang Lulus
difficulty: gampang
patterns: [Penghitung, for + if]
function: jumlah_lulus
starter: |
  def jumlah_lulus(nilai):
      # nilai: list berisi nilai ujian siswa
      # Kembalikan banyaknya siswa yang nilainya minimal 75.
      pass


  print(jumlah_lulus([80, 65, 90, 70, 75]))
tests:
  - call: "jumlah_lulus([80, 65, 90, 70, 75])"
    expected: 3
  - call: "jumlah_lulus([100, 95])"
    expected: 2
    label: semua lulus
  - call: "jumlah_lulus([50, 60, 74])"
    expected: 0
    label: tidak ada yang lulus
  - call: "jumlah_lulus([])"
    expected: 0
    label: belum ada data
hints:
  - "Siapkan variabel penghitung, misalnya `lulus = 0`, sebelum perulangan dimulai."
  - "Di dalam perulangan, periksa setiap nilai dengan `if n >= 75:`. Jika syarat terpenuhi, tambahkan penghitungnya dengan `lulus += 1`."
solution: |
  def jumlah_lulus(nilai):
      lulus = 0
      for n in nilai:
          if n >= 75:
              lulus += 1
      return lulus
explanation: |
  Soal ini menggunakan pola **penghitung**, yaitu gabungan antara perulangan dan kondisi. Bedanya dengan pola akumulasi, yang ditambahkan bukan nilai datanya, melainkan angka `1` setiap kali syaratnya terpenuhi.

  Perhatikan tingkatan indentasinya:

  - `if` berada di dalam `for`, sehingga diperiksa untuk setiap nilai.
  - `lulus += 1` berada di dalam `if`, sehingga hanya dijalankan untuk nilai yang lulus.
  - `return lulus` sejajar dengan `for`, sehingga baru dijalankan setelah semua nilai diperiksa.
---

Setelah ujian akhir selesai, wali kelas ingin tahu berapa banyak siswa yang berhasil lulus tanpa remedial. Batas nilai minimal untuk lulus adalah 75.

### Tugas kamu

Lengkapi fungsi `jumlah_lulus(nilai)` dengan ketentuan berikut:

- `nilai` adalah list berisi nilai ujian setiap siswa.
- Kembalikan **banyaknya** siswa yang nilainya **minimal 75**.

### Contoh

```python
jumlah_lulus([80, 65, 90, 70, 75])  # 3 (yaitu 80, 90, dan 75)
jumlah_lulus([50, 60, 74])          # 0
```
