---
title: Target Tabungan
difficulty: sedang
patterns: [while]
function: bulan_menabung
starter: |
  def bulan_menabung(target, setoran):
      # target: jumlah uang yang ingin dikumpulkan
      # setoran: uang yang ditabung setiap bulan (selalu lebih dari 0)
      # Kembalikan banyaknya bulan sampai tabungan mencapai target.
      pass


  print(bulan_menabung(300000, 50000))
tests:
  - call: "bulan_menabung(300000, 50000)"
    expected: 6
  - call: "bulan_menabung(1000000, 300000)"
    expected: 4
    label: setoran terakhir melebihi target
  - call: "bulan_menabung(50000, 100000)"
    expected: 1
    label: cukup satu kali setor
  - call: "bulan_menabung(0, 25000)"
    expected: 0
    label: target sudah tercapai sejak awal
hints:
  - "Kamu belum tahu berapa kali perlu menabung, sehingga `while` lebih cocok daripada `for`. Siapkan dua variabel: `tabungan = 0` dan `bulan = 0`."
  - "Ulangi selama tabungan masih kurang dari target: `while tabungan < target:`. Di setiap putaran, tambahkan setoran ke tabungan dan tambahkan 1 ke bulan."
  - "Jangan lupa menambah `tabungan` di dalam perulangan. Jika tidak, syaratnya tidak akan pernah berubah dan kode akan berjalan terus-menerus."
solution: |
  def bulan_menabung(target, setoran):
      tabungan = 0
      bulan = 0
      while tabungan < target:
          tabungan += setoran
          bulan += 1
      return bulan
explanation: |
  Soal ini cocok diselesaikan dengan `while` karena jumlah pengulangannya baru diketahui setelah perhitungan selesai.

  Perhatikan test kedua. Setelah 3 bulan, tabungan baru mencapai 900.000, masih kurang dari target. Pada bulan ke-4, tabungan menjadi 1.200.000 dan sudah melewati target, sehingga perulangan berhenti dan jawabannya adalah 4.

  Pada test terakhir, target bernilai 0. Syarat `0 < 0` langsung bernilai `False`, sehingga perulangan tidak berjalan sama sekali dan fungsi mengembalikan 0.

  Bagi yang penasaran, soal ini juga bisa diselesaikan tanpa perulangan, yaitu dengan pembagian yang dibulatkan ke atas. Namun, versi `while` di atas lebih mudah dipahami saat kamu baru belajar.
---

Rina ingin membeli sepatu baru. Ia sudah menentukan target tabungan dan berencana menyisihkan uang dengan jumlah yang sama setiap bulan. Ia penasaran, berapa bulan yang dibutuhkan sampai tabungannya cukup?

### Tugas kamu

Lengkapi fungsi `bulan_menabung(target, setoran)` dengan ketentuan berikut:

- `target` adalah jumlah uang yang ingin dikumpulkan.
- `setoran` adalah uang yang ditabung setiap bulan, nilainya selalu lebih dari 0.
- Tabungan dimulai dari 0.
- Kembalikan banyaknya bulan sampai tabungan **mencapai atau melebihi** target.

### Contoh

```python
bulan_menabung(300000, 50000)    # 6
bulan_menabung(1000000, 300000)  # 4
```
