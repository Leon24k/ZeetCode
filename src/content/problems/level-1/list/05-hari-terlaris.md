---
title: Hari dengan Penjualan Tertinggi
difficulty: menantang
patterns: [Mencari posisi nilai terbesar, enumerate]
function: hari_terlaris
starter: |
  def hari_terlaris(hari, penjualan):
      # hari: list nama hari, contoh ["senin", "selasa", "rabu"]
      # penjualan: list jumlah penjualan, urutannya sesuai dengan list hari
      # Kembalikan nama hari dengan penjualan tertinggi.
      pass


  print(hari_terlaris(["senin", "selasa", "rabu"], [30, 45, 20]))
tests:
  - call: "hari_terlaris(['senin', 'selasa', 'rabu'], [30, 45, 20])"
    expected: "'selasa'"
  - call: "hari_terlaris(['kamis', 'jumat', 'sabtu', 'minggu'], [25, 25, 60, 60])"
    expected: "'sabtu'"
    label: jika seri, ambil hari yang paling awal
  - call: "hari_terlaris(['senin'], [10])"
    expected: "'senin'"
    label: hanya satu hari
  - call: "hari_terlaris(['senin', 'selasa'], [50, 10])"
    expected: "'senin'"
    label: penjualan tertinggi di hari pertama
hints:
  - "Kamu tidak hanya mencari angka terbesar, tetapi juga **posisinya**. Setelah posisi (index) ditemukan, nama harinya bisa diambil dengan `hari[index]`."
  - "Simpan index terbaik sementara, misalnya `terbaik = 0`. Telusuri penjualan dengan `for i, jumlah in enumerate(penjualan):`. Jika `jumlah > penjualan[terbaik]`, perbarui `terbaik = i`."
  - "Gunakan `>`, bukan `>=`. Dengan `>`, index hanya diperbarui jika ditemukan penjualan yang benar-benar lebih besar, sehingga hari yang paling awal tetap dipilih saat terjadi seri."
solution: |
  def hari_terlaris(hari, penjualan):
      terbaik = 0  # index penjualan tertinggi sejauh ini
      for i, jumlah in enumerate(penjualan):
          if jumlah > penjualan[terbaik]:
              terbaik = i
      return hari[terbaik]
explanation: |
  Soal ini adalah pengembangan dari pola **mencari nilai terbesar** di topik Loop. Bedanya, kali ini yang kita simpan adalah **index**, bukan nilainya. Dengan index, kita bisa mengambil data dari list lain yang posisinya bersesuaian.

  `enumerate()` sangat membantu di sini karena memberikan index dan nilai sekaligus di setiap putaran.

  Perhatikan juga aturan seri. Pada test kedua, sabtu dan minggu sama-sama memiliki penjualan 60. Karena kita menggunakan `>`, index baru hanya diperbarui saat ditemukan nilai yang **lebih besar**, sehingga sabtu (yang lebih awal) tetap terpilih. Jika menggunakan `>=`, jawabannya akan berubah menjadi minggu.

  Ada juga cara singkat dengan fungsi bawaan: `hari[penjualan.index(max(penjualan))]`. Cara ini juga memilih hari yang paling awal saat terjadi seri.
---

Pemilik warung kopi mencatat penjualan harian dalam dua list terpisah. List pertama berisi nama hari, sedangkan list kedua berisi jumlah gelas yang terjual pada hari tersebut. Ia ingin tahu hari apa yang paling ramai.

### Tugas kamu

Lengkapi fungsi `hari_terlaris(hari, penjualan)` dengan ketentuan berikut:

- `hari` adalah list berisi nama hari.
- `penjualan` adalah list berisi jumlah penjualan. Elemen ke-`i` adalah penjualan pada `hari[i]`.
- Kedua list memiliki panjang yang sama dan tidak kosong.
- Kembalikan **nama hari** dengan penjualan tertinggi.
- Jika ada beberapa hari dengan penjualan tertinggi yang sama, kembalikan hari yang **paling awal**.

### Contoh

```python
hari_terlaris(["senin", "selasa", "rabu"], [30, 45, 20])
# 'selasa'
```
