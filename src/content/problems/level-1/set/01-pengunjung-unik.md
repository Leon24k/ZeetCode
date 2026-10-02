---
title: Pengunjung Unik
difficulty: gampang
patterns: [Menghapus duplikat]
function: jumlah_unik
starter: |
  def jumlah_unik(pengunjung):
      # pengunjung: list nama, bisa berisi nama yang sama lebih dari sekali
      # Kembalikan banyaknya orang yang berbeda.
      pass


  print(jumlah_unik(["Andi", "Budi", "Andi", "Citra"]))
tests:
  - call: "jumlah_unik(['Andi', 'Budi', 'Andi', 'Citra'])"
    expected: 3
  - call: "jumlah_unik(['Dewi', 'Dewi', 'Dewi'])"
    expected: 1
    label: orang yang sama datang tiga kali
  - call: "jumlah_unik(['Eko', 'Fajar'])"
    expected: 2
    label: tidak ada duplikat
  - call: "jumlah_unik([])"
    expected: 0
    label: belum ada pengunjung
hints:
  - "Set otomatis menghapus data yang dobel. Ubah list menjadi set dengan `set(pengunjung)`."
  - "Setelah menjadi set, hitung banyaknya data dengan `len()`. Jadi, jawabannya cukup `len(set(pengunjung))`."
solution: |
  def jumlah_unik(pengunjung):
      return len(set(pengunjung))
explanation: |
  Ini adalah kegunaan set yang paling sederhana sekaligus paling sering dipakai: **menghapus duplikat**.

  `set(pengunjung)` membuang nama yang dobel, lalu `len()` menghitung berapa nama yang tersisa. Tanpa set, kamu perlu membuat list baru dan memeriksa satu per satu apakah sebuah nama sudah pernah dicatat. Caranya jauh lebih panjang dan lebih lambat.
---

Sebuah perpustakaan mencatat nama setiap pengunjung yang masuk hari ini. Beberapa orang keluar-masuk lebih dari sekali, sehingga namanya tercatat berulang. Petugas ingin tahu berapa orang yang sebenarnya datang.

### Tugas kamu

Lengkapi fungsi `jumlah_unik(pengunjung)` dengan ketentuan berikut:

- `pengunjung` adalah list berisi nama. Nama yang sama bisa muncul lebih dari sekali.
- Kembalikan banyaknya **orang yang berbeda**.

### Contoh

```python
jumlah_unik(["Andi", "Budi", "Andi", "Citra"])  # 3
jumlah_unik([])                                 # 0
```
